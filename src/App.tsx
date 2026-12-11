/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutWoodyFord } from './components/AboutWoodyFord';
import { ContactAndFooter } from './components/ContactAndFooter';
import { FrequentlyAskedQuestions } from './components/FrequentlyAskedQuestions';
import { Hero } from './components/Hero';
import { InventoryAndPathways } from './components/InventoryAndPathways';
import { MissionAndTrust } from './components/MissionAndTrust';
import { Navbar } from './components/Navbar';
import { PaymentAndPreQual } from './components/PaymentAndPreQual';
import { WhyChooseUs } from './components/WhyChooseUs';
import { type CreditPathwayId } from './data/dealershipData';

export default function App() {
  const [selectedPathway, setSelectedPathway] =
    useState<CreditPathwayId>('rebuilding-600');

  function scrollToPreQual() {
    const target = document.getElementById('pre-qualify');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleSelectPathwayForPreQual(pathwayId: CreditPathwayId) {
    setSelectedPathway(pathwayId);
    scrollToPreQual();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WhyChooseUs />
        <AboutWoodyFord />
        <InventoryAndPathways
          onSelectPathwayForPreQual={handleSelectPathwayForPreQual}
        />
        <PaymentAndPreQual selectedPathway={selectedPathway} />
        <MissionAndTrust />
        <FrequentlyAskedQuestions />
      </main>
      <ContactAndFooter />
    </div>
  );
}
