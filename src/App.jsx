import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Menu from './sections/Menu';
import Ambience from './sections/Ambience';
import VideoSection from './sections/VideoSection';
import Gallery from './sections/Gallery';
import InstagramSection from './sections/Instagram';
import Location from './sections/Location';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F3EA] text-[#2B1B16]">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Menu />
          <Ambience />
          <VideoSection />
          <Gallery />
          <InstagramSection />
          <Location />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
