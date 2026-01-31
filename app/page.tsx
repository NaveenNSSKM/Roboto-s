'use client'

import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ButterflyAnimation from '@/components/ButterflyAnimation'
import ClaySection from '@/components/ClaySection'
import TrustCrisis from '@/components/sections/TrustCrisis'
import DiscoveryHub from '@/components/sections/DiscoveryHub'
import EventEngine from '@/components/sections/EventEngine'
import GTMPods from '@/components/sections/GTMPods'
import DiagnosticCTA from '@/components/sections/DiagnosticCTA'
import BuildHomeSections from '@/components/sections/BuildHomeSections'
import Footer from '@/components/Footer'
import { useUniverse } from '@/context/UniverseContext'

export default function HomePage() {
  const { universe } = useUniverse()

  return (
    <main style={{ minHeight: '100vh', background: '#FAFAFA' }}>
      <ButterflyAnimation />
      <Header />
      <Hero />

      <div id="scrolly-sections" className="relative z-10">
        <ClaySection 
          index={0}
          title="The Push" 
          description="Our Discovery Hub identifies high-value VIPs based on intent signals, while Managed Pods execute hyper-personalized multi-channel outreach."
        />
        <ClaySection 
          index={1}
          title="The Hook" 
          description="We produce 3D anamorphic 'Invitation Trailers' and personalized video messages for VIPs to ensure 10/10 registration rates."
        />
        <ClaySection 
          index={2}
          title="The Experience" 
          description="We deploy 3D holographic displays and cinematic product showreels that anchor the experience and drive demo bookings."
        />
      </div>

      <div id="event-engine-section">
        {universe === 'scale' ? (
          <>
            <TrustCrisis />
            <DiscoveryHub />
            <EventEngine />
            <GTMPods />
            <DiagnosticCTA />
          </>
        ) : (
          <BuildHomeSections />
        )}
      </div>

      <Footer />
    </main>
  )
}
