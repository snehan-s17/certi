import Features from '@/components/Features';
import AIChatbotFeature from '@/components/AIChatbotFeature';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20">
        <Features />
        <AIChatbotFeature />
      </div>
      <Footer />
    </main>
  );
}
