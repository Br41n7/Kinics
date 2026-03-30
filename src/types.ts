export type Page = 'home' | 'about' | 'services' | 'projects' | 'quote' | 'careers' | 'contact' | 'admin';
export type AdminPage = 'dashboard' | 'projects' | 'clients' | 'invoices' | 'staff' | 'documents' | 'notifications';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  status: 'Completed' | 'Ongoing';
  image: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  image: string;
  isLeadership?: boolean;
}

export interface JobListing {
  id: string;
  title: string;
  location: string;
  type: string;
}
