import CertificateHolder from '@/components/CertificateHolder';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function CertificateHolderPage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-24 pb-12">
          <CertificateHolder />
        </div>
        <Footer />
      </main>
    </ProtectedRoute>
  );
}
