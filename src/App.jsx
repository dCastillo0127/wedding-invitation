import { EnvelopeLanding } from './components/EnvelopeLanding';
import { Navigation } from './components/Navigation';
import { HeroCountdown } from './components/HeroCountdown';
import { CoupleDetails } from './components/CoupleDetails';
import { PhotoGallery } from './components/PhotoGallery';
import { DressCode } from './components/DressCode';
import { VenueMap } from './components/VenueMap';
import { RsvpForm } from './components/RsvpForm';
import { Footer } from './components/Footer';

export default function App() {
  const handleReplayEnvelope = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Navigation visible />

      <main>
        <EnvelopeLanding />
        <HeroCountdown />
        <CoupleDetails />
        <PhotoGallery />
        <DressCode />
        <VenueMap />
        <RsvpForm />
        <Footer onReplayEnvelope={handleReplayEnvelope} />
      </main>
    </>
  );
}
