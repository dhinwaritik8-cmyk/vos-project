export interface RecentProperty {
  id: string;
  title: string;
  price: number;
  location: string;
  type: string;
}


export interface RecentLead {
  id: string;
  customerName: string;
  mobile: string;
  status: string;
}


export interface AdminDashboardResponse {

  totalUsers: number;

  totalProjects: number;

  totalProperties: number;

  totalLeads: number;

  newLeads: number;

  recentProperties: RecentProperty[];

  recentLeads: RecentLead[];

}