import Profile from '@/components/Profile';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-20">
          <Profile />
        </div>
        <Footer />
      </main>
    </ProtectedRoute>
  );
}
