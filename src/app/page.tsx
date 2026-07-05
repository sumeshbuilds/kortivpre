import Hero from '@/components/Hero';
import WhatWeBuild from '@/components/WhatWeBuild';
import Roadmap from '@/components/Roadmap';
import FounderNote from '@/components/FounderNote';
import FieldNotes from '@/components/FieldNotes';
import Contact from '@/components/Contact'; // Import the new component

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <WhatWeBuild />
      <Roadmap />
      <FounderNote />
      <FieldNotes />
      <Contact />
    </div>
  );
}