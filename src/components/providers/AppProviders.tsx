"use client";

import { type ReactNode } from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { ModalProvider } from "@/context/ModalContext";
import { ComparisonProvider } from "@/context/ComparisonContext";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Preloader } from "@/components/ui/Preloader";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ApplicationModal } from "@/components/forms/ApplicationModal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { StickyMobileCTA } from "@/components/ui/StickyMobileCTA";
import { BackToTop } from "@/components/ui/BackToTop";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <ModalProvider>
        <ComparisonProvider>
          <SmoothScrollProvider>
            <Preloader />
            <CustomCursor />
            <GrainOverlay />
            <ScrollProgress />
            <a href="#main-content" className="skip-link">
              Əsas məzmuna keç
            </a>
            <Header />
            <main id="main-content" className="flex-1 pb-[4.75rem] md:pb-0">
              {children}
            </main>
            <Footer />
            <ApplicationModal />
            <WhatsAppButton />
            <StickyMobileCTA />
            <BackToTop />
          </SmoothScrollProvider>
        </ComparisonProvider>
      </ModalProvider>
    </LanguageProvider>
  );
}
