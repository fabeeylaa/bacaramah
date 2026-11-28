import { Navbar1 } from '@/components/ui/navbar-1';
import Hero from './Hero.jsx';
import Features from './Features.jsx';
import UserRoles from './UserRoles.jsx';
import Footer from './Footer.jsx';

export default function Landing({ onEnter }) {
  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-[#DCE7F5] via-[#F6EFD9] to-[#FDE7D7] text-brand-text font-sans antialiased flex flex-col">
      <Navbar1 onEnter={onEnter} />
      <main className="flex-1">
        <Hero onEnter={onEnter} />
        <Features />
        <UserRoles />
      </main>
      <Footer />
    </div>
  );
}