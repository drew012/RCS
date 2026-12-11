export interface MemorandumCircular {
  id: string;
  doc_no: string;
  date_issued: string;
  year: number | string;
  subject: string;
  file_url: string;
  summary?: string;
  created_at?: string;
}

export interface AarSubmission {
  id: string;
  activity_date: string;
  jail_unit: string;
  fullname_rank: string;
  activity_type: string;
  sender_name: string;
  submitted_by?: string;
  user_id?: string;
  file_url?: string;
  created_at?: string;
}

export interface SingleCarpetaSubmission {
  id: string;
  date_submitted: string;
  jail_unit: string;
  weekly_covered: string;
  jail_population: number;
  encoded_this_week: number;
  remaining_pdl: number;
  submitted_by?: string;
  user_id?: string;
  file_url?: string;
  created_at?: string;
}

export interface UserSession {
  isLoggedIn: boolean;
  userId: string;
  username: string;
  role: 'admin' | 'officer';
  jailUnit?: string;
}

export interface PastoralAdvisory {
  id: string;
  kicker: string;
  date: string;
  title: string;
  summary: string;
  body: string;
  source: string;
  featured?: boolean;
}

export interface FacebookPostEmbed {
  id: string;
  title: string;
  source: string;
  iframeSrc: string;
  height: number;
}
