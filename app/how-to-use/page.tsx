import HowToUse from '@/components/HowToUse';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function HowToUsePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-24 pb-12">
        <HowToUse />
      </div>
      <Footer />
    </main>
  );
}
