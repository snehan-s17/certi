import Dashboard from '@/components/Dashboard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function VerifyPage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-20">
          <Dashboard />
        </div>
        <Footer />
      </main>
    </ProtectedRoute>
  );
}
