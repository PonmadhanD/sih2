export type UserRole = 'admin' | 'enumerator' | 'officer' | 'beneficiary';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  phone?: string;
  language_preference: string;
  avatar_url?: string;
  department?: string;
  district?: string;
  state?: string;
  notifications_enabled: boolean;
}

export interface Beneficiary {
  id: string;
  profile_id?: string;
  aadhar_number?: string;
  date_of_birth?: string;
  gender?: 'male' | 'female' | 'other';
  category?: 'SC' | 'ST' | 'OBC' | 'General' | 'EWS';
  income_bracket?: string;
  education_level?: string;
  occupation?: string;
  family_members?: number;
  address?: string;
  pin_code?: string;
  district?: string;
  state?: string;
  geo_lat?: number;
  geo_lng?: number;
  eligibility_score?: number;
  status: 'pending' | 'approved' | 'rejected' | 'verified';
  duplicate_flag?: boolean;
  documents_verified?: boolean;
  enrolled_by?: string;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  scheme_area: 'agriculture' | 'education' | 'health' | 'livelihood' | 'infrastructure' | 'social_welfare';
  district?: string;
  state?: string;
  budget_allocated: number;
  budget_utilized: number;
  start_date?: string;
  end_date?: string;
  status: 'draft' | 'submitted' | 'approved' | 'active' | 'completed' | 'cancelled';
  approval_status: 'pending' | 'approved' | 'rejected';
  created_by: string;
  created_at: string;
}

export interface Skill {
  id: string;
  name: string;
  description?: string;
  category: 'technical' | 'vocational' | 'soft_skills' | 'entrepreneurship';
  duration_hours?: number;
  max_participants: number;
  certification_available: boolean;
  active: boolean;
}

export interface SkillBatch {
  id: string;
  skill_id: string;
  batch_name: string;
  start_date?: string;
  end_date?: string;
  location?: string;
  instructor_id?: string;
  max_seats: number;
  enrolled_count: number;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'alert';
  read: boolean;
  link?: string;
  created_at: string;
}

export interface DashboardStats {
  total_beneficiaries: number;
  active_projects: number;
  funds_disbursed: number;
  skills_completed: number;
  pending_approvals?: number;
  surveys_completed?: number;
}
