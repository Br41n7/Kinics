import React, { useState } from 'react';
import { 
  LayoutDashboard, FolderKanban, UserCircle, FileText, Bell, LogOut,
  TrendingUp, Clock, FileCheck, Download, Upload, Search, Plus,
  MoreVertical, ChevronRight, Users, DollarSign, Briefcase, CheckCircle2,
  AlertCircle, Filter, Calendar, Settings, Menu, X, Mail, Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { cn } from '../utils';
import { AdminPage, Project } from '../types';
import { PROJECTS, TEAM } from '../constants';
import { TeamMember } from '../types';

// --- Mock Data ---
const REVENUE_DATA = [
  { name: 'Jan', revenue: 4500000 },
  { name: 'Feb', revenue: 5200000 },
  { name: 'Mar', revenue: 4800000 },
  { name: 'Apr', revenue: 6100000 },
  { name: 'May', revenue: 5500000 },
  { name: 'Jun', revenue: 7200000 },
];

const PROJECT_STATUS_DATA = [
  { name: 'Completed', value: 150, color: '#10b981' },
  { name: 'Ongoing', value: 85, color: '#f59e0b' },
  { name: 'Pending', value: 15, color: '#3b82f6' },
];

const CLIENTS = [
  { id: '1', name: 'Federal Ministry of Works', industry: 'Government', projects: 12, status: 'Active' },
  { id: '2', name: 'Dangote Group', industry: 'Manufacturing', projects: 8, status: 'Active' },
  { id: '3', name: 'Shell Petroleum', industry: 'Oil & Gas', projects: 5, status: 'Inactive' },
  { id: '4', name: 'Lagos State Govt', industry: 'Government', projects: 15, status: 'Active' },
];

const INVOICES = [
  { id: 'INV-001', client: 'Dangote Group', amount: '₦4,500,000', date: '2026-03-01', status: 'Paid' },
  { id: 'INV-002', client: 'Shell Petroleum', amount: '₦12,200,000', date: '2026-03-05', status: 'Pending' },
  { id: 'INV-003', client: 'Lagos State Govt', amount: '₦8,750,000', date: '2026-03-10', status: 'Overdue' },
];

// --- Sub-components ---

const Sidebar = ({ activePage, setPage, setMainPage }: { activePage: AdminPage, setPage: (p: AdminPage) => void, setMainPage: (p: any) => void }) => {
  const menuItems: { id: AdminPage, label: string, icon: any }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'clients', label: 'Clients', icon: UserCircle },
    { id: 'invoices', label: 'Invoices', icon: FileText },
    { id: 'staff', label: 'Staff', icon: Users },
    { id: 'documents', label: 'Documents', icon: Briefcase },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="w-64 bg-blue-950 text-white h-screen fixed left-0 top-0 hidden lg:flex flex-col">
      <div className="p-6 flex items-center border-b border-blue-900">
        <div className="bg-orange-500 p-1.5 rounded-lg mr-2">
          <FolderKanban className="w-5 h-5" />
        </div>
        <span className="font-bold text-lg">Kinics Admin</span>
      </div>
      <nav className="flex-grow p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={cn(
                "w-full flex items-center px-4 py-3 rounded-xl transition-all",
                activePage === item.id ? "bg-orange-500 text-white shadow-lg" : "text-blue-300 hover:bg-blue-900 hover:text-white"
              )}
            >
              <Icon className="w-5 h-5 mr-3" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-blue-900">
        <button 
          onClick={() => setMainPage('home')}
          className="w-full flex items-center px-4 py-3 text-blue-300 hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          <span>Exit Dashboard</span>
        </button>
      </div>
    </div>
  );
};

const DashboardHome = () => (
  <div className="space-y-8">
    {/* Stats Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { label: 'Total Projects', value: '250', icon: FolderKanban, color: 'text-blue-600', bg: 'bg-blue-100' },
        { label: 'Ongoing Projects', value: '85', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100' },
        { label: 'Active Clients', value: '42', icon: UserCircle, color: 'text-purple-600', bg: 'bg-purple-100' },
        { label: 'Total Revenue', value: '₦45.2M', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
      ].map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-3 rounded-xl", stat.bg)}>
                <Icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <span className="text-green-500 text-xs font-bold bg-green-50 px-2 py-1 rounded-full">+12%</span>
            </div>
            <h4 className="text-gray-500 text-sm font-medium">{stat.label}</h4>
            <p className="text-2xl font-bold text-blue-950 mt-1">{stat.value}</p>
          </div>
        );
      })}
    </div>

    {/* Charts Row */}
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-blue-950 mb-6">Revenue Overview</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={REVENUE_DATA}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-blue-950 mb-6">Project Distribution</h3>
        <div className="h-80 flex items-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={PROJECT_STATUS_DATA}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {PROJECT_STATUS_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-4 pr-8">
            {PROJECT_STATUS_DATA.map((item, i) => (
              <div key={i} className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-3" style={{backgroundColor: item.color}}></div>
                <span className="text-sm text-gray-600 font-medium">{item.name}</span>
                <span className="text-sm font-bold text-blue-950 ml-auto">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Recent Activities */}
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-lg font-bold text-blue-950">Recent Projects</h3>
        <button className="text-orange-600 text-sm font-bold hover:underline">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Project Name</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Progress</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {PROJECTS.map((project) => (
              <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-lg overflow-hidden mr-3">
                      <img src={project.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <span className="font-bold text-blue-950">{project.title}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{project.category}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="w-32 bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full", project.status === 'Completed' ? "bg-green-500 w-full" : "bg-orange-500 w-3/4")}
                    ></div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    project.status === 'Completed' ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                  )}>
                    {project.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const ProjectManagement = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold text-blue-950">Project Management</h2>
      <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center shadow-lg transition-all">
        <Plus className="w-5 h-5 mr-2" /> Add New Project
      </button>
    </div>
    
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap gap-4">
      <div className="relative flex-grow max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input type="text" placeholder="Search projects..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-orange-500 transition-all" />
      </div>
      <button className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl flex items-center text-gray-600 font-medium hover:bg-gray-100">
        <Filter className="w-4 h-4 mr-2" /> Filter
      </button>
      <button className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl flex items-center text-gray-600 font-medium hover:bg-gray-100">
        <Calendar className="w-4 h-4 mr-2" /> Date Range
      </button>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {PROJECTS.map((project) => (
        <div key={project.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">{project.category}</span>
            <span className={cn(
              "px-2 py-1 rounded-md text-[10px] font-bold uppercase",
              project.status === 'Completed' ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
            )}>
              {project.status}
            </span>
          </div>
          <h4 className="text-lg font-bold text-blue-950 mb-2">{project.title}</h4>
          <p className="text-sm text-gray-500 mb-6 line-clamp-2">{project.description}</p>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-gray-500 uppercase">Progress</span>
                <span className="text-blue-950">{project.status === 'Completed' ? '100%' : '75%'}</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div 
                  className={cn("h-full rounded-full", project.status === 'Completed' ? "bg-green-500 w-full" : "bg-orange-500 w-3/4")}
                ></div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-gray-50">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
                    U{i}
                  </div>
                ))}
              </div>
              <button className="text-blue-900 font-bold text-sm flex items-center">
                Details <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ClientManagement = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold text-blue-950">Client Management</h2>
      <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center shadow-lg transition-all">
        <Plus className="w-5 h-5 mr-2" /> Add New Client
      </button>
    </div>

    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Client Name</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Industry</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Projects</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {CLIENTS.map((client) => (
            <tr key={client.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3 text-blue-600 font-bold">
                    {client.name.charAt(0)}
                  </div>
                  <span className="font-bold text-blue-950">{client.name}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{client.industry}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-950">{client.projects}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  client.status === 'Active' ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                )}>
                  {client.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <button className="text-orange-600 font-bold text-sm hover:underline">View Profile</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const InvoiceManagement = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold text-blue-950">Invoices & Quotations</h2>
      <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center shadow-lg transition-all">
        <Plus className="w-5 h-5 mr-2" /> Create New Invoice
      </button>
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Invoice ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Client</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {INVOICES.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap font-bold text-blue-950">{invoice.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{invoice.client}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-950">{invoice.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      invoice.status === 'Paid' ? "bg-green-100 text-green-700" : 
                      invoice.status === 'Pending' ? "bg-orange-100 text-orange-700" : "bg-red-100 text-red-700"
                    )}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Download className="w-4 h-4 text-gray-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-blue-950 mb-6">Revenue Summary</h3>
        <div className="space-y-6">
          {[
            { label: 'Total Invoiced', value: '₦85.4M', color: 'bg-blue-500' },
            { label: 'Total Paid', value: '₦62.1M', color: 'bg-green-500' },
            { label: 'Outstanding', value: '₦23.3M', color: 'bg-orange-500' },
          ].map((item, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500 font-medium">{item.label}</span>
                <span className="text-blue-950 font-bold">{item.value}</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full">
                <div className={cn("h-full rounded-full", item.color)} style={{width: '70%'}}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const StaffManagement = () => {
  const [staff, setStaff] = useState<TeamMember[]>(TEAM);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<TeamMember | null>(null);
  const [formData, setFormData] = useState<Partial<TeamMember>>({
    name: '',
    role: '',
    department: '',
    email: '',
    phone: '',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400'
  });

  const handleOpenModal = (member?: TeamMember) => {
    if (member) {
      setEditingStaff(member);
      setFormData(member);
    } else {
      setEditingStaff(null);
      setFormData({
        name: '',
        role: '',
        department: '',
        email: '',
        phone: '',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingStaff(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStaff) {
      setStaff(staff.map(s => s.id === editingStaff.id ? { ...s, ...formData } as TeamMember : s));
    } else {
      const newMember: TeamMember = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
      } as TeamMember;
      setStaff([...staff, newMember]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to remove this employee?')) {
      setStaff(staff.filter(s => s.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-blue-950">Employee Directory</h2>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center shadow-lg transition-all"
        >
          <Plus className="w-5 h-5 mr-2" /> Add Employee
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Employee</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Department</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {staff.map((member) => (
                <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full overflow-hidden mr-3 border border-gray-100">
                        <img src={member.image} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <p className="font-bold text-blue-950">{member.name}</p>
                        <p className="text-xs text-gray-500">{member.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700">
                      {member.department}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center text-xs text-gray-600">
                        <Mail className="w-3 h-3 mr-2 text-gray-400" /> {member.email}
                      </div>
                      <div className="flex items-center text-xs text-gray-600">
                        <Phone className="w-3 h-3 mr-2 text-gray-400" /> {member.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => handleOpenModal(member)}
                        className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                        title="Edit Employee"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(member.id)}
                        className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                        title="Delete Employee"
                      >
                        <LogOut className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-blue-950/50 backdrop-blur-sm"
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-blue-950">
                  {editingStaff ? 'Edit Employee Profile' : 'Add New Employee'}
                </h3>
                <button onClick={handleCloseModal} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-orange-500 transition-all" 
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Role</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-orange-500 transition-all" 
                      placeholder="e.g. Project Manager"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Department</label>
                    <select 
                      required 
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-orange-500 transition-all"
                    >
                      <option value="">Select Dept</option>
                      <option value="Executive Management">Executive Management</option>
                      <option value="Civil">Civil</option>
                      <option value="Electrical">Electrical</option>
                      <option value="Mechanical">Mechanical</option>
                      <option value="Human Resources">Human Resources</option>
                      <option value="Finance">Finance</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
                    <input 
                      type="email" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-orange-500 transition-all" 
                      placeholder="email@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone</label>
                    <input 
                      type="tel" 
                      required 
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-orange-500 transition-all" 
                      placeholder="+234 ..."
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Profile Picture URL</label>
                    <input 
                      type="url" 
                      required 
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-orange-500 transition-all" 
                      placeholder="https://..."
                    />
                  </div>
                </div>
                <div className="pt-4">
                  <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-bold shadow-lg transition-all">
                    {editingStaff ? 'Update Profile' : 'Add Employee'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main Admin Component ---

export const AdminDashboard = ({ setMainPage }: { setMainPage: (p: any) => void }) => {
  const [activePage, setActivePage] = useState<AdminPage>('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard': return <DashboardHome />;
      case 'projects': return <ProjectManagement />;
      case 'clients': return <ClientManagement />;
      case 'invoices': return <InvoiceManagement />;
      case 'staff': return <StaffManagement />;
      default: return <div className="p-12 text-center bg-white rounded-2xl shadow-sm border border-gray-100">
        <AlertCircle className="w-12 h-12 text-orange-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-blue-950">Section Coming Soon</h3>
        <p className="text-gray-500">The {activePage} module is currently under development.</p>
      </div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <Sidebar activePage={activePage} setPage={setActivePage} setMainPage={setMainPage} />

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-blue-950/50 z-40 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        ></div>
      )}

      {/* Mobile Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 w-64 bg-blue-950 text-white z-50 transition-transform duration-300 lg:hidden",
        isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex justify-between items-center border-b border-blue-900">
          <span className="font-bold text-lg">Kinics Admin</span>
          <button onClick={() => setIsMobileSidebarOpen(false)}><X /></button>
        </div>
        <nav className="p-4 space-y-2">
          {['dashboard', 'projects', 'clients', 'invoices', 'staff', 'documents', 'notifications'].map((id) => (
            <button
              key={id}
              onClick={() => { setActivePage(id as AdminPage); setIsMobileSidebarOpen(false); }}
              className={cn(
                "w-full flex items-center px-4 py-3 rounded-xl transition-all capitalize",
                activePage === id ? "bg-orange-500 text-white" : "text-blue-300 hover:bg-blue-900"
              )}
            >
              <span className="font-medium">{id}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow lg:ml-64 flex flex-col">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-100 h-16 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center">
            <button 
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden mr-4 p-2 hover:bg-gray-100 rounded-lg"
            >
              <Menu className="w-6 h-6 text-blue-950" />
            </button>
            <h1 className="text-xl font-bold text-blue-950 capitalize">{activePage}</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5 text-gray-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-gray-100 mx-2"></div>
            <div className="flex items-center cursor-pointer group">
              <div className="text-right mr-3 hidden sm:block">
                <p className="text-sm font-bold text-blue-950 group-hover:text-orange-600 transition-colors">Admin User</p>
                <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Super Admin</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 font-bold border border-orange-200">
                AU
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 lg:p-10 max-w-7xl mx-auto w-full">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};
