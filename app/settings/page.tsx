import Settings from '@/components/Settings';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-20">
          <Settings />
        </div>
        <Footer />
      </main>
    </ProtectedRoute>
  );
}
