export interface Client {
  id: number;
  client_name: string;
  email: string;
  phone: string;
  wellness_goal: string;
  programme_type: string;
  session_attendance: number;
  progress_milestone: string;
  start_date: string;
  end_date: string;
  renewal_date: string;
  status: 'Active' | 'Completed' | 'Pending';
  created_at?: string;
}

export interface DashboardStats {
  totalClients: number;
  activeProgrammes: number;
  completedProgrammes: number;
  upcomingRenewals: number;
  recentClients: Array<{
    id: number;
    client_name: string;
    email: string;
    programme_type: string;
    session_attendance: number;
    created_at: string;
    status: 'Active' | 'Completed' | 'Pending';
  }>;
}

export interface AlertItem {
  id: number;
  client_name: string;
  email: string;
  phone: string;
  renewal_date: string;
  programme_type: string;
  status: string;
}

export interface ReportData {
  programmeDistribution: Array<{ name: string; value: number }>;
  statusDistribution: Array<{ name: string; value: number }>;
  attendanceStatistics: Array<{ name: string; attendance: number; program: string }>;
}
