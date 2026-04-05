import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AddMedicine from "./pages/AddMedicine";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyOTP from "./pages/VerifyOTP";
import ResetPassword from "./pages/ResetPassword";
import EditMedicine from "./pages/EditMedicine";
import History from "./pages/History";
import AddCaregiver from "./pages/AddCaregiver";
import CaregiverDashboard from "./pages/CaregiverDashboard";
import CaregiverHistory from "./pages/CaregiverHistory";
import CaregiverProfile from "./pages/CaregiverProfile";
import CaregiverRefillHistory from "./pages/CaregiverRefillHistory";
import RefillMedicine from "./pages/RefillMedicine";



function App() {
  return (
    
      <Routes>

        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-medicine" element={<AddMedicine />} />
        <Route path="/edit-medicine/:id" element={<EditMedicine />} />
        <Route path="/history" element={<History />} />

        <Route path="/add-caregiver" element={<AddCaregiver />} />
        <Route path="/caregiver" element={<CaregiverDashboard />} />
        <Route path="/caregiver-history" element={<CaregiverHistory />} />
        <Route path="/caregiver-profile" element={<CaregiverProfile />} />

        <Route
          path="/caregiverrefill-history/:medicineId"
          element={<CaregiverRefillHistory />}
        />

        <Route
          path="/refill-medicine/:id"
          element={<RefillMedicine />}
        />
        


      </Routes>
    
  );
}

export default App;
