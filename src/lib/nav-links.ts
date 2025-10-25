import {
  Home,
  Briefcase,
  BarChart,
  Users,
  Handshake,
  Activity,
  Contact,
  TrendingUp,
  Lightbulb,
  FileText,
  Mail,
  Megaphone,
  Package,
  Presentation,
  Warehouse,
  Truck,
  FilePlus,
  AtSign,
  RadioTower,
  File,
  Eye,
  Bot,
  MessageCircle,
  UsersRound,
} from 'lucide-react';

export const navLinks = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/my-jobs', icon: Briefcase, label: 'My Jobs' },
  {
    label: 'Sales',
    icon: BarChart,
    basePath: '/sales',
    children: [
      { href: '/sales/leads', icon: Users, label: 'Leads' },
      { href: '/clients', icon: Handshake, label: 'Deals' },
      { href: '/sales/activities', icon: Activity, label: 'Activities' },
      { href: '/sales/accounts', icon: Contact, label: 'Accounts' },
      { href: '/sales/contacts', icon: Users, label: 'Contacts' },
      { href: '/sales/forecasts', icon: TrendingUp, label: 'Forecasts' },
      { href: '/sales/solutions', icon: Lightbulb, label: 'Solutions' },
    ]
  },
  { href: '/invoicing', icon: FileText, label: 'Invoices' },
  { href: '/sales-inbox', icon: Mail, label: 'SalesInbox' },
  { href: '/campaigns', icon: Megaphone, label: 'Campaigns' },
  {
    label: 'Products',
    icon: Package,
    basePath: '/products',
    children: [
      { href: '/ecommerce', icon: Package, label: 'Products' },
    ]
  },
  {
    label: 'CRM Visuals',
    icon: Presentation,
    basePath: '/crm-visuals',
    children: [
      { href: '/crm-visuals/inventory', icon: Warehouse, label: 'Inventory' },
      { href: '/crm-visuals/vendors', icon: Truck, label: 'Vendors' },
      { href: '/crm-visuals/purchase-order', icon: FilePlus, label: 'Purchase Order' },
      { href: '/crm-visuals/invoices', icon: FileText, label: 'Invoices' },
      { href: '/crm-visuals/sales-inbox', icon: Mail, label: 'SalesInbox' },
    ]
  },
  { href: '/social', icon: AtSign, label: 'Social' },
  { href: '/command-center', icon: RadioTower, label: 'Command Center' },
  { href: '/documents', icon: File, label: 'Documents' },
  { href: '/visitors', icon: Eye, label: 'Visitors' },
];
