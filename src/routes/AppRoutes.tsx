
import { Routes,Route } from "react-router";
import { GuestRoute } from "./guads/GuestRoutes";
import LoginPage from "@/features/auth/pages/LoginPage";
import SignupPage from "@/features/auth/pages/SignupPage";
import OTPPage from "@/features/auth/pages/OTPPage";
import ResetPsdPage from "@/features/auth/pages/ResetPsdPage";
import ForgotPsdPage from "@/features/auth/pages/ForgotPsdPage";
import HomePage from "@/features/home/pages/HomePage";
import Dashboard from "@/features/dashboard/pages/Dashboard";
import AboutPage from "@/components/common/AboutPage";
import ContactPage from "@/components/common/ContactPage";
import PublicLayout from "@/components/layout/PublicLayout";
import { ProtectedRoute } from "./guads/ProtectedRoutes";
import ChatPage from "@/features/chat/pages/ChatPage";
import OnboardingPage from "@/features/onboarding/pages/OnboardingPage";
import ExpertProfilePage from "@/features/dashboard/pages/ExpertProfilePage";


export default function AppRoutes() {
  return (
    <Routes>
      {/* ====test chat */}
       <Route
            path="/chat"
            element={
                <Dashboard/>
            }
          />

         

          <Route
            path="/experts/:id"
            element={
                <ExpertProfilePage/>
            }
          />


      {/* ========= ABOUT PAGE */}
        <Route element = {<PublicLayout/>}>
          <Route
            path="/about"
            element={
                <AboutPage/>
            }
          />

        <Route
          path="/"
          element={
              <HomePage/>
          }
        />
        <Route
          path="/contact"
          element={
              <ContactPage/>
          }
        />
        </Route>

      {/* ======== AUTH PAGES */}
     <Route
        path="/auth/login"
        element={
          <GuestRoute>
            <LoginPage/>
          </GuestRoute>
        }
      />
      <Route
        path="/auth/signup"
        element={
          <GuestRoute>
            <SignupPage />
          </GuestRoute>
        }
      />
      <Route
        path="/auth/forgot-password"
        element={
          <GuestRoute>
            <ForgotPsdPage />
          </GuestRoute>
        }
      />
     <Route
        path="/auth/otp/:mode"
        element={
          <GuestRoute>
            <OTPPage />
          </GuestRoute>
        }
      />

      <Route
        path="/auth/otp/:mode"
        element={
          <GuestRoute>
            <OTPPage/>
          </GuestRoute>
        }
      />
      <Route
        path="/auth/reset-password"
        element={
          <GuestRoute>
            <ResetPsdPage />
          </GuestRoute>
        }
      />

      {/* ========== PROTECTED ROUTES */}
       <Route
        path="/dashboard"
        element={
            
          <ProtectedRoute>
            <Dashboard/>
          </ProtectedRoute>   
        }
      />
       <Route
            path="/onboarding"
            element={
                
                <ProtectedRoute>
                  <OnboardingPage/>
                </ProtectedRoute>  
                  }
        />
    </Routes>
  );
}