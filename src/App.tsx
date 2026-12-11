import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { VortexHero } from './components/VortexHero';
import { CommandModules } from './components/CommandModules';
import { AdvisoriesSection } from './components/AdvisoriesSection';
import { CircularsArchive } from './components/CircularsArchive';
import { PersonnelRecords } from './components/PersonnelRecords';
import { ContactHelpdesk } from './components/ContactHelpdesk';
import {
  AarSubmissionModal,
  AuthModal,
  CircularDetailModal,
  ComplianceKitModal,
} from './components/PortalModals';
import {
  clearStoredSession,
  fetchAarSubmissions,
  fetchMemorandumCirculars,
  fetchSingleCarpetaSubmissions,
  getStoredSession,
  persistSession,
} from './services/supabaseService';
import type {
  AarSubmission,
  MemorandumCircular,
  SingleCarpetaSubmission,
  UserSession,
} from './types/chaplaincy';

type PendingPortal = 'aar' | 'compliance' | null;

export default function App() {
  const [session, setSession] = useState<UserSession | null>(() =>
    getStoredSession()
  );
  const [circulars, setCirculars] = useState<MemorandumCircular[]>([]);
  const [aarRecords, setAarRecords] = useState<AarSubmission[]>([]);
  const [scRecords, setScRecords] = useState<SingleCarpetaSubmission[]>([]);
  const [loadingCirculars, setLoadingCirculars] = useState(true);
  const [loadingRecords, setLoadingRecords] = useState(true);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingPortal, setPendingPortal] = useState<PendingPortal>(null);
  const [aarModalOpen, setAarModalOpen] = useState(false);
  const [complianceModalOpen, setComplianceModalOpen] = useState(false);
  const [selectedCircular, setSelectedCircular] =
    useState<MemorandumCircular | null>(null);
  const [circularsHighlighted, setCircularsHighlighted] = useState(false);

  const loadCirculars = useCallback(async () => {
    setLoadingCirculars(true);
    const { records } = await fetchMemorandumCirculars();
    setCirculars(records);
    setLoadingCirculars(false);
  }, []);

  const loadPersonnelRecords = useCallback(
    async (activeSession: UserSession | null) => {
      setLoadingRecords(true);
      const [aarRes, scRes] = await Promise.all([
        fetchAarSubmissions(activeSession),
        fetchSingleCarpetaSubmissions(activeSession),
      ]);
      setAarRecords(aarRes.records);
      setScRecords(scRes.records);
      setLoadingRecords(false);
    },
    []
  );

  useEffect(() => {
    void loadCirculars();
  }, [loadCirculars]);

  useEffect(() => {
    void loadPersonnelRecords(session);
  }, [session, loadPersonnelRecords]);

  const handleOpenAar = () => {
    if (!session) {
      setPendingPortal('aar');
      setAuthModalOpen(true);
      return;
    }
    setAarModalOpen(true);
  };

  const handleOpenCompliance = () => {
    if (!session) {
      setPendingPortal('compliance');
      setAuthModalOpen(true);
      return;
    }
    setComplianceModalOpen(true);
  };

  const handleFocusCirculars = () => {
    const el = document.getElementById('memorandum-circular');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setCircularsHighlighted(true);
    window.setTimeout(() => setCircularsHighlighted(false), 1800);
  };

  const handleAuthenticated = (newSession: UserSession) => {
    persistSession(newSession);
    setSession(newSession);
    setAuthModalOpen(false);

    if (pendingPortal === 'aar') {
      setAarModalOpen(true);
    } else if (pendingPortal === 'compliance') {
      setComplianceModalOpen(true);
    }
    setPendingPortal(null);
  };

  const handleLogout = () => {
    clearStoredSession();
    setSession(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#111827]">
      <Navbar
        session={session}
        onOpenAuth={() => {
          setPendingPortal(null);
          setAuthModalOpen(true);
        }}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        <VortexHero
          session={session}
          circulars={circulars}
          aarRecords={aarRecords}
          scRecords={scRecords}
          onOpenAar={handleOpenAar}
          onOpenCompliance={handleOpenCompliance}
          onOpenAuth={() => {
            setPendingPortal(null);
            setAuthModalOpen(true);
          }}
          onInspectCircular={(mc) => setSelectedCircular(mc)}
          onFocusCirculars={handleFocusCirculars}
        />

        <CommandModules
          onOpenAar={handleOpenAar}
          onOpenCompliance={handleOpenCompliance}
          onFocusCirculars={handleFocusCirculars}
        />

        <AdvisoriesSection />

        <CircularsArchive
          circulars={circulars}
          loading={loadingCirculars}
          highlighted={circularsHighlighted}
          onInspectCircular={(mc) => setSelectedCircular(mc)}
        />

        <PersonnelRecords
          session={session}
          aarRecords={aarRecords}
          scRecords={scRecords}
          loading={loadingRecords}
          onOpenAuth={() => {
            setPendingPortal(null);
            setAuthModalOpen(true);
          }}
          onOpenAar={handleOpenAar}
          onOpenCompliance={handleOpenCompliance}
        />

        <ContactHelpdesk />
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="bg-[#0B1F3A] text-[#CBD5E1] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <p className="text-white/80">
            &copy; 2026 BJMP Regional Chaplaincy Section · National Capital
            Region. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#home"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Back to Top
            </a>
            <button
              type="button"
              onClick={handleOpenAar}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              AAR Portal
            </button>
            <button
              type="button"
              onClick={handleOpenCompliance}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Compliance Kit
            </button>
            <button
              type="button"
              onClick={handleFocusCirculars}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Memorandum Circulars
            </button>
            <a
              href="/bjmprcs-standalone.html"
              download="index.html"
              className="text-[#E6C782] hover:text-white font-semibold transition-colors whitespace-nowrap"
            >
              Download VS Code HTML
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Operational Portals & Modals */}
      <AuthModal
        isOpen={authModalOpen}
        pendingActionLabel={
          pendingPortal === 'aar'
            ? 'After Activity Report (AAR) Portal'
            : pendingPortal === 'compliance'
              ? 'RCS Compliance Kit'
              : undefined
        }
        onClose={() => {
          setAuthModalOpen(false);
          setPendingPortal(null);
        }}
        onAuthenticated={handleAuthenticated}
      />

      <AarSubmissionModal
        isOpen={aarModalOpen}
        session={session}
        onClose={() => setAarModalOpen(false)}
        onSubmitted={(record) => setAarRecords((prev) => [record, ...prev])}
      />

      <ComplianceKitModal
        isOpen={complianceModalOpen}
        session={session}
        onClose={() => setComplianceModalOpen(false)}
        onSubmitted={(record) => setScRecords((prev) => [record, ...prev])}
      />

      <CircularDetailModal
        circular={selectedCircular}
        onClose={() => setSelectedCircular(null)}
      />
    </div>
  );
}
