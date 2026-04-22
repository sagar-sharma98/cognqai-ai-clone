import { useState } from "react";
import { PLACEHOLDER_PAGE_COPY } from "./config/siteContent";
import { modalMessages } from "./config/modalContent";
import AboutSection from "./components/AboutSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import InfoModal from "./components/InfoModal";
import Navbar from "./components/Navbar";
import PlaceholderPage from "./components/PlaceholderPage";
import RoadmapBannerSection from "./components/RoadmapBannerSection";
import ProcessSection from "./components/ProcessSection";
import ServicesSection from "./components/ServicesSection";
import WhyChooseSection from "./components/WhyChooseSection";

function HomePage({ onOpenModal }) {
  return (
    <main>
      <HeroSection onOpenModal={onOpenModal} />
      <AboutSection onOpenModal={onOpenModal} />
      <ServicesSection onOpenModal={onOpenModal} />
      <WhyChooseSection />
      <ProcessSection />
      <CTASection onOpenModal={onOpenModal} />
      <RoadmapBannerSection onOpenModal={onOpenModal} />
    </main>
  );
}

function App() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    ...modalMessages.default,
  });
  const currentPath =
    typeof window !== "undefined" ? window.location.pathname || "/" : "/";
  const placeholderContent = PLACEHOLDER_PAGE_COPY[currentPath];
  const openInfoModal = ({
    title = modalMessages.default.title,
    message = modalMessages.default.message,
  } = {}) => {
    setModalState({
      isOpen: true,
      title,
      message,
    });
  };
  const closeInfoModal = () => {
    setModalState((current) => ({ ...current, isOpen: false }));
  };

  return (
    <div className="min-h-screen bg-[var(--surface)] text-slate-800">
      <div className="relative z-10" id="top">
        <Navbar currentPath={currentPath} onOpenModal={openInfoModal} />

        {placeholderContent ? (
          <PlaceholderPage
            title={placeholderContent.title}
            description={placeholderContent.description}
            onOpenModal={openInfoModal}
          />
        ) : (
          <HomePage onOpenModal={openInfoModal} />
        )}

        <Footer onOpenModal={openInfoModal} />
      </div>

      <InfoModal
        isOpen={modalState.isOpen}
        title={modalState.title}
        message={modalState.message}
        onClose={closeInfoModal}
      />
    </div>
  );
}

export default App;
