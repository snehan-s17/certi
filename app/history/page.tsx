import History from '@/components/History';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function HistoryPage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-20">
          <History />
        </div>
        <Footer />
      </main>
    </ProtectedRoute>
  );
}
