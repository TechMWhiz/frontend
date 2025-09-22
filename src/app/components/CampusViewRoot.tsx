// src/components/CampusViewRoot.tsx
import { useState } from "react";
import UniversityHeader from "./UniversityHeader";
import HeroSection from "./HeroSection";
import ProgramsSection from "./ProgramsSection";
import CampusSection from "./CampusSection";
import StudentLifeSection from "./StudentLifeSection";
import DepartmentsSection from "./DepartmentsSection";
import FacultySection from "./FacultySection";
import AnnouncementsSection from "./AnnouncementsSection";
import EventsSection from "./EventsSection";
import Footer from "./Footer";
import AdminDashboard from "./AdminDashboard";
import AdminLogin from "./AdminLogin";
import { Toaster, toast } from 'sonner';


export default function CampusViewRoot() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleAdminToggle = () => {
    if (isAdminMode && isAuthenticated) {
      setIsAdminMode(false);
      setIsAuthenticated(false);
      setShowLogin(false);
    } else {
      setShowLogin(true);
    }
  };

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsAuthenticated(true);
      setIsAdminMode(true);
      setShowLogin(false);
    }
  };

  const handleBackToSite = () => {
    setShowLogin(false);
    setIsAdminMode(false);
  };

  if (showLogin && !isAuthenticated) {
    return (
      <>
        <AdminLogin onLogin={handleLogin} onBack={handleBackToSite} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <UniversityHeader 
        onAdminToggle={handleAdminToggle} 
        isAdminMode={isAdminMode}
        isAuthenticated={isAuthenticated}
      />
      <main>
        {isAdminMode && isAuthenticated ? (
          <AdminDashboard />
        ) : (
          <>
            <HeroSection />
            <ProgramsSection />
            <CampusSection />
            <StudentLifeSection />
            <DepartmentsSection />
            <FacultySection />
            <AnnouncementsSection />
            <EventsSection />
          </>
        )}
      </main>
      {!isAdminMode && <Footer />}
      <Toaster />
    </div>
  );
}
