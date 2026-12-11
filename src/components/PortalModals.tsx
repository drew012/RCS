import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  ShieldCheck,
  X,
} from 'lucide-react';
import { NCR_JAIL_UNITS, VALUES_FOCUS_TOPICS } from '../data/ncrData';
import type {
  AarSubmission,
  MemorandumCircular,
  SingleCarpetaSubmission,
  UserSession,
} from '../types/chaplaincy';
import {
  submitAarRecord,
  submitSingleCarpetaRecord,
} from '../services/supabaseService';

/* =========================================================
   1. AUTHENTICATION MODAL (SIGN IN / REGISTER)
   ========================================================= */
interface AuthModalProps {
  isOpen: boolean;
  pendingActionLabel?: string;
  onClose: () => void;
  onAuthenticated: (session: UserSession) => void;
}

export function AuthModal({
  isOpen,
  pendingActionLabel,
  onClose,
  onAuthenticated,
}: AuthModalProps) {
  const [username, setUsername] = useState('');
  const [jailUnit, setJailUnit] = useState<string>(NCR_JAIL_UNITS[33] || NCR_JAIL_UNITS[0]);
  const [role, setRole] = useState<'officer' | 'admin'>('officer');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = username.trim() || (role === 'admin' ? 'admin' : 'JO1 DELA CRUZ');
    const session: UserSession = {
      isLoggedIn: true,
      userId: `usr-${cleanName.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Date.now().toString().slice(-4)}`,
      username: cleanName,
      role,
      jailUnit,
    };
    onAuthenticated(session);
  };

  const quickSignIn = (presetRole: 'officer' | 'admin') => {
    const session: UserSession =
      presetRole === 'admin'
        ? {
            isLoggedIn: true,
            userId: 'admin-ncr-master',
            username: 'admin',
            role: 'admin',
            jailUnit: 'BJMP NCR Regional Headquarters',
          }
        : {
            isLoggedIn: true,
            userId: 'officer-taguig-01',
            username: 'JO1 DELA CRUZ, JUAN A.',
            role: 'officer',
            jailUnit: 'Taguig City Jail - Male & Female Dormitory',
          };
    onAuthenticated(session);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F3A]/60 backdrop-blur-xs"
    >
      <div className="w-full max-w-md bg-white rounded-lg border border-[#E4E1DA] shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E4E1DA] flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#9A6D1F]">
              Personnel Portal Access
            </p>
            <h3
              id="auth-modal-title"
              className="mt-1 font-serif text-xl font-semibold text-[#0B1F3A]"
            >
              Sign In to BJMP RCS
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="w-9 h-9 rounded-md inline-flex items-center justify-center text-[#4B5563] hover:bg-[#F3F1EC] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {pendingActionLabel && (
            <p className="text-xs text-[#0F3D7A] bg-[#F3F6FA] border border-[#DCE5F2] rounded-md px-3.5 py-2.5">
              Sign in to continue to <strong>{pendingActionLabel}</strong>.
            </p>
          )}

          <div>
            <label
              htmlFor="auth-username"
              className="block text-xs font-semibold text-[#111827] mb-1.5"
            >
              Officer Name or Account Username
            </label>
            <input
              id="auth-username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g., JO1 DELA CRUZ, JUAN A. or admin"
              className="w-full px-3.5 py-2 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="auth-unit"
              className="block text-xs font-semibold text-[#111827] mb-1.5"
            >
              Assigned NCR Jail Unit
            </label>
            <select
              id="auth-unit"
              value={jailUnit}
              onChange={(e) => setJailUnit(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
            >
              {NCR_JAIL_UNITS.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#111827] mb-1.5">
              Account Access Level
            </span>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#F3F1EC] rounded-md">
              <button
                type="button"
                onClick={() => setRole('officer')}
                className={`py-2 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  role === 'officer'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-[#4B5563]'
                }`}
              >
                Unit Personnel
              </button>
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`py-2 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  role === 'admin'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-[#4B5563]'
                }`}
              >
                Regional Admin
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#0F3D7A] transition-colors cursor-pointer"
          >
            Continue to Portal
          </button>

          <div className="pt-4 border-t border-[#E4E1DA]">
            <p className="text-[11px] text-[#6B7280] mb-2.5">
              Quick Session Preview
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => quickSignIn('officer')}
                className="py-2 px-3 text-xs font-semibold text-[#0B1F3A] bg-[#F8F7F4] border border-[#D4CFC5] rounded-md hover:border-[#0B1F3A] transition-colors cursor-pointer"
              >
                Unit Officer View
              </button>
              <button
                type="button"
                onClick={() => quickSignIn('admin')}
                className="py-2 px-3 text-xs font-semibold text-[#0B1F3A] bg-[#F8F7F4] border border-[#D4CFC5] rounded-md hover:border-[#0B1F3A] transition-colors cursor-pointer"
              >
                Regional Admin View
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =========================================================
   2. AFTER ACTIVITY REPORT (AAR) SUBMISSION MODAL
   ========================================================= */
interface AarSubmissionModalProps {
  isOpen: boolean;
  session: UserSession | null;
  onClose: () => void;
  onSubmitted: (record: AarSubmission) => void;
}

export function AarSubmissionModal({
  isOpen,
  session,
  onClose,
  onSubmitted,
}: AarSubmissionModalProps) {
  const today = new Date().toISOString().slice(0, 10);
  const [activityDate, setActivityDate] = useState(today);
  const [jailUnit, setJailUnit] = useState<string>(
    session?.jailUnit && NCR_JAIL_UNITS.includes(session.jailUnit)
      ? session.jailUnit
      : NCR_JAIL_UNITS[33] || NCR_JAIL_UNITS[0]
  );
  const [fullnameRank, setFullnameRank] = useState(
    session?.role === 'officer' ? session.username : ''
  );
  const [activityType, setActivityType] = useState<string>(VALUES_FOCUS_TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setConfirmation(null);

    const { record, syncedToCloud } = await submitAarRecord({
      activity_date: activityDate,
      jail_unit: jailUnit,
      fullname_rank: fullnameRank.trim().toUpperCase(),
      activity_type: activityType,
      sender_name: senderName.trim(),
      submitted_by: session?.username || 'Unit Officer',
      user_id: session?.userId,
      file_url: fileUrl.trim() || undefined,
    });

    onSubmitted(record);
    setSaving(false);
    setConfirmation(
      syncedToCloud
        ? 'After Activity Report filed and synced to the regional database.'
        : 'After Activity Report recorded in your personnel ledger.'
    );
    setSenderName('');
    setFileUrl('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="aar-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F3A]/60 backdrop-blur-xs overflow-y-auto"
    >
      <div className="w-full max-w-xl bg-white rounded-lg border border-[#E4E1DA] shadow-2xl overflow-hidden my-8">
        <div className="px-6 py-5 border-b border-[#E4E1DA] flex items-center justify-between bg-[#FAF9F7]">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#9A6D1F]">
              Weekly Directive · 34 NCR Facilities
            </p>
            <h3
              id="aar-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-[#0B1F3A]"
            >
              Submit After Activity Report (AAR)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AAR portal"
            className="w-9 h-9 rounded-md inline-flex items-center justify-center text-[#4B5563] hover:bg-[#EBE8E1] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="aar-date"
                className="block text-xs font-semibold text-[#111827] mb-1.5"
              >
                Date Conducted
              </label>
              <input
                id="aar-date"
                type="date"
                required
                value={activityDate}
                onChange={(e) => setActivityDate(e.target.value)}
                className="w-full px-3.5 py-2 text-sm font-mono bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="aar-rank"
                className="block text-xs font-semibold text-[#111827] mb-1.5"
              >
                Rank &amp; Full Name
              </label>
              <input
                id="aar-rank"
                type="text"
                required
                value={fullnameRank}
                onChange={(e) => setFullnameRank(e.target.value)}
                placeholder="JO1 DELA CRUZ, JUAN A."
                className="w-full px-3.5 py-2 text-sm uppercase bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="aar-unit"
              className="block text-xs font-semibold text-[#111827] mb-1.5"
            >
              NCR Jail Unit (34 Facilities)
            </label>
            <select
              id="aar-unit"
              value={jailUnit}
              onChange={(e) => setJailUnit(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
            >
              {NCR_JAIL_UNITS.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="aar-focus"
              className="block text-xs font-semibold text-[#111827] mb-1.5"
            >
              Values Focus &amp; Venue
            </label>
            <select
              id="aar-focus"
              value={activityType}
              onChange={(e) => setActivityType(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
            >
              {VALUES_FOCUS_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="aar-subject"
              className="block text-xs font-semibold text-[#111827] mb-1.5"
            >
              Activity Subject / Remarks
            </label>
            <input
              id="aar-subject"
              type="text"
              required
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g., Monday Flag Ceremony Values Reflection & Prayer"
              className="w-full px-3.5 py-2 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="aar-file"
              className="block text-xs font-semibold text-[#111827] mb-1.5"
            >
              Signed AAR Document Link (Optional PDF / Drive URL)
            </label>
            <input
              id="aar-file"
              type="url"
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3.5 py-2 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
            />
          </div>

          {confirmation && (
            <div
              role="status"
              className="flex items-center gap-2 p-3 rounded-md bg-[#F0FDF4] border border-[#BBF7D0] text-xs font-medium text-[#14532D]"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{confirmation}</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#4B5563] hover:text-[#111827] cursor-pointer"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#0F3D7A] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {saving ? 'Filing Report...' : 'Submit Weekly AAR'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =========================================================
   3. RCS COMPLIANCE KIT (SINGLE CARPETA) MODAL
   ========================================================= */
interface ComplianceKitModalProps {
  isOpen: boolean;
  session: UserSession | null;
  onClose: () => void;
  onSubmitted: (record: SingleCarpetaSubmission) => void;
}

export function ComplianceKitModal({
  isOpen,
  session,
  onClose,
  onSubmitted,
}: ComplianceKitModalProps) {
  const today = new Date().toISOString().slice(0, 10);
  const [dateSubmitted, setDateSubmitted] = useState(today);
  const [jailUnit, setJailUnit] = useState<string>(
    session?.jailUnit && NCR_JAIL_UNITS.includes(session.jailUnit)
      ? session.jailUnit
      : NCR_JAIL_UNITS[33] || NCR_JAIL_UNITS[0]
  );
  const [weeklyCovered, setWeeklyCovered] = useState('Dec 7 – Dec 13, 2026');
  const [population, setPopulation] = useState('850');
  const [encoded, setEncoded] = useState('820');
  const [saving, setSaving] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  if (!isOpen) return null;

  const popNum = Math.max(0, Number.parseInt(population, 10) || 0);
  const encNum = Math.max(0, Number.parseInt(encoded, 10) || 0);
  const remainingPdl = Math.max(0, popNum - encNum);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setConfirmation(null);

    const { record, syncedToCloud } = await submitSingleCarpetaRecord({
      date_submitted: dateSubmitted,
      jail_unit: jailUnit,
      weekly_covered: weeklyCovered.trim(),
      jail_population: popNum,
      encoded_this_week: encNum,
      remaining_pdl: remainingPdl,
      submitted_by: session?.username || 'Unit Officer',
      user_id: session?.userId,
    });

    onSubmitted(record);
    setSaving(false);
    setConfirmation(
      syncedToCloud
        ? 'Single Carpeta compliance report synced to the regional database.'
        : 'Single Carpeta compliance report recorded in your personnel ledger.'
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="compliance-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F3A]/60 backdrop-blur-xs overflow-y-auto"
    >
      <div className="w-full max-w-xl bg-white rounded-lg border border-[#E4E1DA] shadow-2xl overflow-hidden my-8">
        <div className="px-6 py-5 border-b border-[#E4E1DA] flex items-center justify-between bg-[#FAF9F7]">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#9A6D1F]">
              RCS Compliance Hub · Single Carpeta
            </p>
            <h3
              id="compliance-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-[#0B1F3A]"
            >
              Weekly Single Carpeta Submission
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close compliance kit"
            className="w-9 h-9 rounded-md inline-flex items-center justify-center text-[#4B5563] hover:bg-[#EBE8E1] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="sc-date"
                className="block text-xs font-semibold text-[#111827] mb-1.5"
              >
                Date Submitted
              </label>
              <input
                id="sc-date"
                type="date"
                required
                value={dateSubmitted}
                onChange={(e) => setDateSubmitted(e.target.value)}
                className="w-full px-3.5 py-2 text-sm font-mono bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sc-period"
                className="block text-xs font-semibold text-[#111827] mb-1.5"
              >
                Weekly Period Covered
              </label>
              <input
                id="sc-period"
                type="text"
                required
                value={weeklyCovered}
                onChange={(e) => setWeeklyCovered(e.target.value)}
                placeholder="e.g., Dec 7 – Dec 13, 2026"
                className="w-full px-3.5 py-2 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="sc-unit"
              className="block text-xs font-semibold text-[#111827] mb-1.5"
            >
              NCR Jail Unit
            </label>
            <select
              id="sc-unit"
              value={jailUnit}
              onChange={(e) => setJailUnit(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
            >
              {NCR_JAIL_UNITS.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label
                htmlFor="sc-pop"
                className="block text-xs font-semibold text-[#111827] mb-1.5"
              >
                Jail Population
              </label>
              <input
                id="sc-pop"
                type="number"
                min={0}
                required
                value={population}
                onChange={(e) => setPopulation(e.target.value)}
                className="w-full px-3.5 py-2 text-sm font-mono tabular-nums bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sc-encoded"
                className="block text-xs font-semibold text-[#111827] mb-1.5"
              >
                Encoded This Week
              </label>
              <input
                id="sc-encoded"
                type="number"
                min={0}
                required
                value={encoded}
                onChange={(e) => setEncoded(e.target.value)}
                className="w-full px-3.5 py-2 text-sm font-mono tabular-nums bg-[#F8F7F4] border border-[#D4CFC5] rounded-md focus:bg-white focus:border-[#0F3D7A] focus:outline-none"
              />
            </div>

            <div className="bg-[#FAF9F7] border border-[#E4E1DA] rounded-md px-3.5 py-2 flex flex-col justify-center">
              <span className="text-[11px] uppercase tracking-wider text-[#6B7280]">
                Remaining PDL
              </span>
              <span
                className={`font-mono text-lg font-semibold tabular-nums ${
                  remainingPdl === 0 ? 'text-[#14532D]' : 'text-[#991B1B]'
                }`}
              >
                {remainingPdl.toLocaleString()}
              </span>
            </div>
          </div>

          {confirmation && (
            <div
              role="status"
              className="flex items-center gap-2 p-3 rounded-md bg-[#F0FDF4] border border-[#BBF7D0] text-xs font-medium text-[#14532D]"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{confirmation}</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#4B5563] hover:text-[#111827] cursor-pointer"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#0F3D7A] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {saving ? 'Recording...' : 'Submit Compliance Entry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =========================================================
   4. MEMORANDUM CIRCULAR ACCESSION DETAIL MODAL
   ========================================================= */
interface CircularDetailModalProps {
  circular: MemorandumCircular | null;
  onClose: () => void;
}

export function CircularDetailModal({
  circular,
  onClose,
}: CircularDetailModalProps) {
  if (!circular) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mc-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F3A]/60 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg bg-white rounded-lg border border-[#E4E1DA] shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E4E1DA] flex items-center justify-between bg-[#FAF9F7]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#9A6D1F]">
            <FileText className="w-4 h-4" />
            <span>{circular.doc_no}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document details"
            className="w-9 h-9 rounded-md inline-flex items-center justify-center text-[#4B5563] hover:bg-[#EBE8E1] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          <h3
            id="mc-detail-title"
            className="font-serif text-xl font-semibold text-[#0B1F3A] leading-snug"
          >
            {circular.subject}
          </h3>

          <dl className="mt-5 grid grid-cols-2 gap-4 py-4 border-y border-[#E4E1DA] text-xs">
            <div>
              <dt className="uppercase tracking-wider text-[#6B7280]">
                Document Reference
              </dt>
              <dd className="mt-1 font-mono font-semibold text-[#0B1F3A]">
                {circular.doc_no}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-wider text-[#6B7280]">
                Date Issued
              </dt>
              <dd className="mt-1 font-mono font-medium text-[#111827] tabular-nums">
                {circular.date_issued} ({circular.year})
              </dd>
            </div>
          </dl>

          <p className="mt-5 text-sm leading-relaxed text-[#4B5563]">
            {circular.summary ||
              'Official policy directive issued under the Bureau of Jail Management and Penology Chaplaincy Service repository. Open the source document below to inspect signed annexes and implementing rules.'}
          </p>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#4B5563] hover:text-[#111827] cursor-pointer"
            >
              Close
            </button>
            {circular.file_url && circular.file_url !== '#' && (
              <a
                href={circular.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#0F3D7A] transition-colors"
              >
                <span>Open Official Document</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
