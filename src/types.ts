export interface Profile {
  id: string;
  full_name: string;
  role: 'admin' | 'employee';
}

export interface Attendance {
  id: string;
  user_id: string;
  check_in: string;
  check_out: string | null;
  work_hours: number | null;
  leave_status: boolean;
  leave_description: string | null;
  profiles?: {
    full_name: string;
  };
}