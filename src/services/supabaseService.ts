import { createClient } from '@supabase/supabase-js';
import type {
  AarSubmission,
  MemorandumCircular,
  SingleCarpetaSubmission,
  UserSession,
} from '../types/chaplaincy';
import {
  FALLBACK_AAR_RECORDS,
  FALLBACK_CIRCULARS,
  FALLBACK_SC_RECORDS,
} from '../data/ncrData';

// Preserved user-provided BJMP RCS Supabase repository configuration
const SUPABASE_URL = 'https://ibdeplhebknhyidqywns.supabase.co';
const SUPABASE_KEY = 'sb_publishable_158pAO69sV1qQ9kOgl7NTg_rKlU-V5F';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const LOCAL_AAR_KEY = 'bjmprcs_local_aar_v1';
const LOCAL_SC_KEY = 'bjmprcs_local_sc_v1';

function readLocal<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function saveLocal<T>(key: string, items: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function getStoredSession(): UserSession | null {
  try {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
    const userId = sessionStorage.getItem('userId');
    if (!isLoggedIn || !userId) return null;

    const username = sessionStorage.getItem('username') || 'Officer';
    const rawRole = (
      sessionStorage.getItem('role') ||
      sessionStorage.getItem('userRole') ||
      ''
    )
      .trim()
      .toLowerCase();
    const role: 'admin' | 'officer' =
      username.trim().toLowerCase() === 'admin' || rawRole === 'admin'
        ? 'admin'
        : 'officer';
    const jailUnit = sessionStorage.getItem('jailUnit') || undefined;

    return { isLoggedIn: true, userId, username, role, jailUnit };
  } catch {
    return null;
  }
}

export function persistSession(session: UserSession): void {
  sessionStorage.setItem('isLoggedIn', 'true');
  sessionStorage.setItem('userId', session.userId);
  sessionStorage.setItem('username', session.username);
  sessionStorage.setItem('role', session.role);
  if (session.jailUnit) {
    sessionStorage.setItem('jailUnit', session.jailUnit);
  }
}

export function clearStoredSession(): void {
  sessionStorage.removeItem('isLoggedIn');
  sessionStorage.removeItem('userId');
  sessionStorage.removeItem('username');
  sessionStorage.removeItem('role');
  sessionStorage.removeItem('userRole');
  sessionStorage.removeItem('jailUnit');
}

export async function fetchMemorandumCirculars(): Promise<{
  records: MemorandumCircular[];
  fromLiveRepo: boolean;
}> {
  try {
    const { data, error } = await supabase
      .from('memorandum_circulars')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(40);

    if (!error && data && data.length > 0) {
      return {
        records: data.map((row: Record<string, unknown>, idx: number) => ({
          id: String(row.id ?? `mc-live-${idx}`),
          doc_no: String(row.doc_no ?? 'N/A'),
          date_issued: String(row.date_issued ?? 'N/A'),
          year: (row.year as number | string) ?? '',
          subject: String(row.subject ?? 'Untitled Policy Issuance'),
          file_url: String(row.file_url ?? '#'),
          created_at: row.created_at ? String(row.created_at) : undefined,
        })),
        fromLiveRepo: true,
      };
    }
  } catch {
    // Graceful fallback below
  }

  return { records: FALLBACK_CIRCULARS, fromLiveRepo: false };
}

export async function fetchAarSubmissions(
  session: UserSession | null
): Promise<{ records: AarSubmission[]; fromLiveRepo: boolean }> {
  const localRecords = readLocal<AarSubmission>(LOCAL_AAR_KEY);

  try {
    let query = supabase
      .from('aar_submissions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (session && session.role !== 'admin') {
      const filters: string[] = [];
      if (session.userId) filters.push(`user_id.eq.${session.userId}`);
      if (session.username) filters.push(`submitted_by.eq."${session.username}"`);
      if (filters.length > 0) {
        query = query.or(filters.join(','));
      }
    }

    const { data, error } = await query;
    if (!error && data && data.length > 0) {
      const remote: AarSubmission[] = data.map(
        (r: Record<string, unknown>, idx: number) => ({
          id: String(r.id ?? `aar-live-${idx}`),
          activity_date: String(r.activity_date ?? 'N/A'),
          jail_unit: String(r.jail_unit ?? 'N/A'),
          fullname_rank: String(r.fullname_rank ?? 'N/A'),
          activity_type: String(r.activity_type ?? 'Values Focus'),
          sender_name: String(r.sender_name ?? 'N/A'),
          submitted_by: r.submitted_by ? String(r.submitted_by) : undefined,
          user_id: r.user_id ? String(r.user_id) : undefined,
          file_url: r.file_url ? String(r.file_url) : undefined,
          created_at: r.created_at ? String(r.created_at) : undefined,
        })
      );
      return { records: [...localRecords, ...remote], fromLiveRepo: true };
    }
  } catch {
    // Graceful fallback below
  }

  const combined = [...localRecords, ...FALLBACK_AAR_RECORDS];
  if (session && session.role !== 'admin') {
    const filtered = combined.filter(
      (r) =>
        r.user_id === session.userId ||
        r.submitted_by?.toLowerCase() === session.username.toLowerCase()
    );
    return {
      records: filtered.length > 0 ? filtered : combined.slice(0, 3),
      fromLiveRepo: false,
    };
  }

  return { records: combined, fromLiveRepo: false };
}

export async function fetchSingleCarpetaSubmissions(
  session: UserSession | null
): Promise<{ records: SingleCarpetaSubmission[]; fromLiveRepo: boolean }> {
  const localRecords = readLocal<SingleCarpetaSubmission>(LOCAL_SC_KEY);

  try {
    let query = supabase
      .from('single_carpeta_submissions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (session && session.role !== 'admin') {
      const filters: string[] = [];
      if (session.userId) filters.push(`user_id.eq.${session.userId}`);
      if (session.username) filters.push(`submitted_by.eq."${session.username}"`);
      if (filters.length > 0) {
        query = query.or(filters.join(','));
      }
    }

    const { data, error } = await query;
    if (!error && data && data.length > 0) {
      const remote: SingleCarpetaSubmission[] = data.map(
        (s: Record<string, unknown>, idx: number) => ({
          id: String(s.id ?? `sc-live-${idx}`),
          date_submitted: String(s.date_submitted ?? 'N/A'),
          jail_unit: String(s.jail_unit ?? 'N/A'),
          weekly_covered: String(s.weekly_covered ?? 'N/A'),
          jail_population: Number(s.jail_population ?? 0),
          encoded_this_week: Number(s.encoded_this_week ?? 0),
          remaining_pdl: Number(s.remaining_pdl ?? 0),
          submitted_by: s.submitted_by ? String(s.submitted_by) : undefined,
          user_id: s.user_id ? String(s.user_id) : undefined,
          file_url: s.file_url ? String(s.file_url) : undefined,
          created_at: s.created_at ? String(s.created_at) : undefined,
        })
      );
      return { records: [...localRecords, ...remote], fromLiveRepo: true };
    }
  } catch {
    // Graceful fallback below
  }

  const combined = [...localRecords, ...FALLBACK_SC_RECORDS];
  return { records: combined, fromLiveRepo: false };
}

export async function submitAarRecord(
  payload: Omit<AarSubmission, 'id' | 'created_at'>
): Promise<{ record: AarSubmission; syncedToCloud: boolean }> {
  const newRecord: AarSubmission = {
    ...payload,
    id: `aar-${Date.now()}`,
    created_at: new Date().toISOString(),
  };

  let syncedToCloud = false;
  try {
    const { error } = await supabase.from('aar_submissions').insert([
      {
        activity_date: payload.activity_date,
        jail_unit: payload.jail_unit,
        fullname_rank: payload.fullname_rank,
        activity_type: payload.activity_type,
        sender_name: payload.sender_name,
        submitted_by: payload.submitted_by,
        user_id: payload.user_id,
        file_url: payload.file_url || null,
      },
    ]);
    if (!error) syncedToCloud = true;
  } catch {
    syncedToCloud = false;
  }

  if (!syncedToCloud) {
    const existing = readLocal<AarSubmission>(LOCAL_AAR_KEY);
    saveLocal(LOCAL_AAR_KEY, [newRecord, ...existing]);
  }

  return { record: newRecord, syncedToCloud };
}

export async function submitSingleCarpetaRecord(
  payload: Omit<SingleCarpetaSubmission, 'id' | 'created_at'>
): Promise<{ record: SingleCarpetaSubmission; syncedToCloud: boolean }> {
  const newRecord: SingleCarpetaSubmission = {
    ...payload,
    id: `sc-${Date.now()}`,
    created_at: new Date().toISOString(),
  };

  let syncedToCloud = false;
  try {
    const { error } = await supabase.from('single_carpeta_submissions').insert([
      {
        date_submitted: payload.date_submitted,
        jail_unit: payload.jail_unit,
        weekly_covered: payload.weekly_covered,
        jail_population: payload.jail_population,
        encoded_this_week: payload.encoded_this_week,
        remaining_pdl: payload.remaining_pdl,
        submitted_by: payload.submitted_by,
        user_id: payload.user_id,
      },
    ]);
    if (!error) syncedToCloud = true;
  } catch {
    syncedToCloud = false;
  }

  if (!syncedToCloud) {
    const existing = readLocal<SingleCarpetaSubmission>(LOCAL_SC_KEY);
    saveLocal(LOCAL_SC_KEY, [newRecord, ...existing]);
  }

  return { record: newRecord, syncedToCloud };
}

export function exportAarToCsv(records: AarSubmission[]): void {
  const headers = [
    'Date Conducted',
    'Jail Unit',
    'Rank & Full Name',
    'Values Focus',
    'Subject',
    'Submitted By',
    'Attachment URL',
  ];
  const rows = records.map((r) =>
    [
      r.activity_date || '',
      `"${(r.jail_unit || '').replace(/"/g, '""')}"`,
      `"${(r.fullname_rank || '').replace(/"/g, '""')}"`,
      `"${(r.activity_type || '').replace(/"/g, '""')}"`,
      `"${(r.sender_name || '').replace(/"/g, '""')}"`,
      `"${(r.submitted_by || '').replace(/"/g, '""')}"`,
      r.file_url || '',
    ].join(',')
  );

  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `BJMP_RCS_Personnel_AAR_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportSingleCarpetaToCsv(records: SingleCarpetaSubmission[]): void {
  const headers = [
    'Date Submitted',
    'Jail Unit',
    'Weekly Covered',
    'Jail Population',
    'Encoded This Week',
    'Remaining PDL',
    'Submitted By',
  ];
  const rows = records.map((s) =>
    [
      s.date_submitted || '',
      `"${(s.jail_unit || '').replace(/"/g, '""')}"`,
      `"${(s.weekly_covered || '').replace(/"/g, '""')}"`,
      s.jail_population,
      s.encoded_this_week,
      s.remaining_pdl,
      `"${(s.submitted_by || '').replace(/"/g, '""')}"`,
    ].join(',')
  );

  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `BJMP_RCS_Single_Carpeta_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
