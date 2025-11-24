import React, { createContext, useContext, useEffect, useState } from "react";

import { fetchMe, logoutUser } from "@/features/auth/services/AuthApi";
import { socket } from "@/services/socket";

type User = {
  name: string;
  id: string;
  email: string;
  role:string;
  onboarded:boolean
};

type AuthContextType = {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  socket: any;
  socketConnected: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  socket,
  socketConnected: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [socketConnected, setSocketConnected] = useState<boolean>(false);

  // ---- Register socket when user exists ----
  useEffect(() => {
    if (!user) return;

    if (!socket.connected) {
      socket.connect();
    }

    socket.on("connect", () => {
      console.log("🔌 Socket connected");
      setSocketConnected(true);
      socket.emit("register", user.id);
    });

    return () => {
      socket.off("connect");
    };
  }, [user]);
  const login = (user: User) => {
    setUser(user);
  };

  const logout = async () => {
    try {
      await logoutUser()
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setUser(null); 
      if (socket.connected) socket.disconnect();
    }
  };

  // ---- Restore logged-in user on refresh ----
  useEffect(() => {
    async function init() {
      try {
        const me = await fetchMe();
        setUser(me);
      } catch (err) {
        console.log("User not logged in.");
        logout();
      }
    }

    init();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        socket,
        socketConnected,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
