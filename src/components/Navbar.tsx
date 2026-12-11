import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS } from '../data/ncrData';
import type { UserSession } from '../types/chaplaincy';

interface NavbarProps {
  session: UserSession | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

const NAV_LINKS = [
  { label: 'Command', href: '#command-modules' },
  { label: 'Advisories', href: '#advisories' },
  { label: 'Circulars', href: '#memorandum-circular' },
  { label: 'Records', href: '#personnel-records' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar({ session, onOpenAuth, onLogout }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const checkScroll = () => {
      const hero = document.getElementById('home');
      if (!hero) {
        setOverHero(false);
        return;
      }
      setOverHero(hero.getBoundingClientRect().bottom > 80);
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 backdrop-blur-md border-b ${
        overHero
          ? 'bg-[#050C1B]/75 border-white/10 text-white'
          : 'bg-[#F8F7F4]/95 border-[#E4E1DA] text-[#0B1F3A]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line institutional wordmark (Vortex orbits this emblem when scrolled down) */}
        <a
          href="#home"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span
            id="header-brand-seal"
            className={`w-9 h-9 rounded-full overflow-hidden border bg-[#0B1F3A] shrink-0 transition-colors ${
              overHero ? 'border-[#38BDF8]/50' : 'border-[#C69B4B]/70'
            }`}
          >
            <img
              src={ASSETS.sealRcs}
              alt="BJMP RCS Seal"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </span>
          <span
            className={`font-serif text-lg font-semibold tracking-tight whitespace-nowrap transition-colors ${
              overHero ? 'text-white' : 'text-[#0B1F3A]'
            }`}
          >
            BJMP RCS
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[1.5px] hover:after:w-full after:transition-all after:duration-200 ${
                overHero
                  ? 'text-[#CBD5E1] hover:text-white after:bg-[#38BDF8]'
                  : 'text-[#4B5563] hover:text-[#0B1F3A] after:bg-[#0F3D7A]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          {session ? (
            <button
              type="button"
              onClick={onLogout}
              title={`Signed in as ${session.username} (${session.role}) — Click to sign out`}
              className={`px-4 py-2 text-xs font-semibold rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 max-w-[200px] truncate cursor-pointer ${
                overHero
                  ? 'text-white bg-white/10 border-white/20 hover:border-[#FBBF24]'
                  : 'text-[#0B1F3A] bg-white border-[#D4CFC5] hover:border-[#0B1F3A]'
              }`}
            >
              Sign Out · {session.username}
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className={`px-5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                overHero
                  ? 'text-[#050C1B] bg-white hover:bg-[#E0F2FE]'
                  : 'text-white bg-[#0B1F3A] hover:bg-[#0F3D7A]'
              }`}
            >
              Sign In
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={
            mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors cursor-pointer ${
            overHero
              ? 'text-white hover:bg-white/10'
              : 'text-[#0B1F3A] hover:bg-[#EBE8E1]'
          }`}
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-b px-5 pb-5 pt-2 ${
            overHero
              ? 'bg-[#071124] border-white/10 text-white'
              : 'bg-[#F8F7F4] border-[#E4E1DA] text-[#111827]'
          }`}
        >
          <nav
            className={`flex flex-col divide-y ${
              overHero ? 'divide-white/10' : 'divide-[#E4E1DA]'
            }`}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-2">
            {session ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onLogout();
                }}
                className={`w-full py-2.5 px-4 text-sm font-semibold rounded-md border cursor-pointer ${
                  overHero
                    ? 'text-white bg-white/10 border-white/20'
                    : 'text-[#0B1F3A] bg-white border-[#D4CFC5]'
                }`}
              >
                Sign Out ({session.username})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className={`w-full py-2.5 px-4 text-sm font-semibold rounded-md cursor-pointer ${
                  overHero
                    ? 'text-[#050C1B] bg-white'
                    : 'text-white bg-[#0B1F3A]'
                }`}
              >
                Sign In / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
