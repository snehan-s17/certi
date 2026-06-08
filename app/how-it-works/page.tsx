import HowItWorks from '@/components/HowItWorks';
import FAQ from '@/components/FAQ';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20">
        <HowItWorks />
        <FAQ />
      </div>
      <Footer />
    </main>
  );
}
