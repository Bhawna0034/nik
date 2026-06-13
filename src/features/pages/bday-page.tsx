"use client";

import { useRef, useState } from "react";
import Landing from "./landing";
import LoveNotes from "./love-notes";
import Gallery from "./gallery";
import DistanceSection from "./distance-section";
import FinalSection from "./final-section";
import { WarningModal } from "./warning-modal";
import { GiftReveal } from "./gift-reveal";

export default function BdayPage() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const [journeyStarted, setJourneyStarted] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);

  const finalSectionRef = useRef<HTMLDivElement>(null);
  const handleRevealGift = () => {
    setShowWarningModal(true);
  };
  const startJourney = () => {
    setJourneyStarted(true);
    setTimeout(() => {
      journeyRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };
  const handleProceedFromModal = () => {
    setShowWarningModal(false);
    setGiftOpened(true);
  };
  return (
    <main className="w-full">
      <Landing onStart={startJourney} />
      {journeyStarted && (
        <div ref={journeyRef}>
          <LoveNotes />
          <Gallery />
          <DistanceSection />
          <div ref={finalSectionRef}>
            <FinalSection onRevealGift={handleRevealGift} />
          </div>
        </div>
      )}

      <WarningModal
        isOpen={showWarningModal}
        onClose={() => setShowWarningModal(false)}
        onProceed={handleProceedFromModal}
      />
      <GiftReveal isOpen={giftOpened} onClose={() => setGiftOpened(false)} />
    </main>
  );
}
