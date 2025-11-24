import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.svg";
import { NavLink } from "react-router";
import { Button } from "../ui/button";
import { useAuth } from "@/contexts/AuthContext";

export default function NavigationBar() {
  const [open, setOpen] = useState(false);
  const {user,logout} = useAuth()

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="w-full sticky top-0 z-50 bg-background/60 backdrop-blur-xl border-b border-primary/10 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img src={logo} alt="AgriConnect Logo" className="h-10 w-auto" />
          <span className="text-lg font-semibold text-foreground hidden sm:inline">
            YieldHub
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-foreground/70 hover:text-primary"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          
          <div className="h-5 w-px bg-foreground/20 mx-2"></div>

          {/* Auth Buttons */}
          {user? 
            <Button
              onClick={logout}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Logout
            </Button>:
            <NavLink
              to="/auth/login"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Log in
            </NavLink>
          }
          {
            user?
              <NavLink
              to="/dashboard"
              >
              <Button variant="default">Dashboard</Button>
              </NavLink>
            :
            <NavLink
            to="/auth/signup"
            >
            <Button variant="default">Get Started</Button>
            </NavLink>
          }
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-4">
          {
            user?
            <NavLink
            to="/dashboard"
            >
              <Button>Dashboard</Button>
            </NavLink>
            :
            <NavLink
            to="/auth/signup"
            >
              <Button>Get Started</Button>
            </NavLink>
          }
          <button
            onClick={() => setOpen(!open)}
            className="text-foreground/80 hover:text-primary transition-colors"
          >
           {open ? (
                <X className="w-8 h-8 text-foreground hover:text-primary transition-transform hover:scale-110" />
              ) : (
                <Menu className="w-8 h-8 text-foreground hover:text-primary transition-transform hover:scale-110" />
              )}

          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-background/80 backdrop-blur-xl border-t border-primary/10 px-6 py-4 space-y-4 transition-all">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              onClick={() => setOpen(false)}
              className="block text-foreground/80 hover:text-primary text-sm font-medium"
            >
              {link.name}
            </NavLink>
          ))}

          <div className="pt-3 border-t border-foreground/10 flex flex-col gap-3">
            {user?
            <Button onClick={logout}>Logout</Button>
            :
            <NavLink
              to="/auth/login"
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-foreground/70 hover:text-primary"
            >
              Log in
            </NavLink>}
          </div>
        </div>
      )}
    </nav>
  );
}
