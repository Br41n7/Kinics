import { Service, Project, TeamMember, JobListing } from './types';

export const SERVICES: Service[] = [
  {
    id: 'civil',
    title: 'Civil Engineering Works',
    description: 'Structural designs, road construction, and infrastructure development with precision and durability.',
    icon: 'HardHat',
    image: 'https://images.unsplash.com/photo-1503387762-592dee58c160?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'electrical',
    title: 'Electrical Engineering & Power Installations',
    description: 'High-voltage installations, power distribution systems, and renewable energy solutions.',
    icon: 'Zap',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'mechanical',
    title: 'Mechanical Engineering Services',
    description: 'HVAC systems, industrial machinery maintenance, and plumbing engineering solutions.',
    icon: 'Settings',
    image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'design',
    title: 'Engineering Design & Supervision',
    description: 'Comprehensive CAD designs, technical drawings, and rigorous site supervision.',
    icon: 'PencilRuler',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'planning',
    title: 'Project Planning & Execution',
    description: 'Strategic project management, resource allocation, and timely delivery of complex projects.',
    icon: 'Calendar',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'contracting',
    title: 'General Engineering Contracting',
    description: 'Turnkey solutions for diverse engineering needs across various industrial sectors.',
    icon: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800',
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Urban Bridge Reconstruction',
    category: 'Civil',
    status: 'Completed',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
    description: 'A major structural overhaul of the city central bridge.',
  },
  {
    id: '2',
    title: 'Solar Farm Installation',
    category: 'Electrical',
    status: 'Ongoing',
    image: 'https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?auto=format&fit=crop&q=80&w=800',
    description: '50MW solar power plant for the regional grid.',
  },
  {
    id: '3',
    title: 'Industrial HVAC System',
    category: 'Mechanical',
    status: 'Completed',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
    description: 'Custom ventilation system for a large manufacturing plant.',
  },
  {
    id: '4',
    title: 'Smart Office Complex',
    category: 'Design',
    status: 'Ongoing',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    description: 'Modern office design with integrated smart technologies.',
  },
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Engr. Samuel Adebayo',
    role: 'Managing Director / CEO',
    department: 'Executive Management',
    email: 's.adebayo@badmusconstruction.com',
    phone: '+234 801 111 2222',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    isLeadership: true,
  },
  {
    id: '2',
    name: 'Engr. Sarah Johnson',
    role: 'Head of Electrical Engineering',
    department: 'Electrical',
    email: 's.johnson@badmusconstruction.com',
    phone: '+234 802 222 3333',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    isLeadership: true,
  },
  {
    id: '3',
    name: 'Engr. Michael Chen',
    role: 'Chief Structural Engineer',
    department: 'Civil',
    email: 'm.chen@badmusconstruction.com',
    phone: '+234 803 333 4444',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    isLeadership: true,
  },
  {
    id: '4',
    name: 'Amina Yusuf',
    role: 'HR Manager',
    department: 'Human Resources',
    email: 'a.yusuf@badmusconstruction.com',
    phone: '+234 804 444 5555',
    image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '5',
    name: 'Olawale Bakare',
    role: 'Site Supervisor',
    department: 'Civil',
    email: 'o.bakare@badmusconstruction.com',
    phone: '+234 805 555 6666',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
  },
];

export const JOBS: JobListing[] = [
  { id: '1', title: 'Senior Civil Engineer', location: 'Ado-Ekiti', type: 'Full-time' },
  { id: '2', title: 'Electrical Project Manager', location: 'Ibadan', type: 'Full-time' },
  { id: '3', title: 'Graduate Trainee (Mechanical)', location: 'Ado-Ekiti', type: 'Internship' },
];
