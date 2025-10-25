import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type Client = {
  id: string;
  name: string;
  email: string;
  company: string;
  status: 'Active' | 'Inactive' | 'Lead';
};

export type Invoice = {
  id: string;
  clientName: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: ImagePlaceholder;
};

export const clients: Client[] = [
  { id: 'C001', name: 'Innovate Corp', email: 'contact@innovate.com', company: 'Innovate Corp', status: 'Active' },
  { id: 'C002', name: 'Solutions Inc.', email: 'support@solutions.com', company: 'Solutions Inc.', status: 'Active' },
  { id: 'C003', name: 'Tech Giants', email: 'hello@techgiants.com', company: 'Tech Giants', status: 'Inactive' },
  { id: 'C004', name: 'Data Systems', email: 'admin@datasystems.com', company: 'Data Systems', status: 'Active' },
  { id: 'C005', name: 'Future Enterprises', email: 'info@future.com', company: 'Future Enterprises', status: 'Lead' },
  { id: 'C006', name: 'Quantum Solutions', email: 'contact@quantum.io', company: 'Quantum Solutions', status: 'Active' },
  { id: 'C007', name: 'Synergy Group', email: 'info@synergy.co', company: 'Synergy Group', status: 'Inactive' },
];

export const invoices: Invoice[] = [
  { id: 'INV-001', clientName: 'Innovate Corp', amount: 2500, status: 'Paid', date: '2023-01-15' },
  { id: 'INV-002', clientName: 'Solutions Inc.', amount: 1500, status: 'Pending', date: '2023-02-20' },
  { id: 'INV-003', clientName: 'Tech Giants', amount: 3500, status: 'Overdue', date: '2023-01-10' },
  { id: 'INV-004', clientName: 'Data Systems', amount: 450, status: 'Paid', date: '2023-03-01' },
  { id: 'INV-005', clientName: 'Innovate Corp', amount: 3000, status: 'Pending', date: '2023-03-05' },
  { id: 'INV-006', clientName: 'Quantum Solutions', amount: 5000, status: 'Paid', date: '2023-02-28' },
  { id: 'INV-007', clientName: 'Synergy Group', amount: 1200, status: 'Overdue', date: '2023-02-15' },
];

export const products: Product[] = [
  { id: 'P001', name: 'Managed IT Services', description: 'Comprehensive IT support and management for your business.', price: 299.99, image: PlaceHolderImages[0] },
  { id: 'P002', name: 'Cloud Solutions', description: 'Scalable and secure cloud infrastructure and services.', price: 199.99, image: PlaceHolderImages[1] },
  { id: 'P003', name: 'Cybersecurity Package', description: 'Protect your business from digital threats with our advanced security.', price: 499.99, image: PlaceHolderImages[2] },
  { id: 'P004', name: 'Data Backup & Recovery', description: 'Ensure your data is safe and recoverable in any situation.', price: 99.99, image: PlaceHolderImages[3] },
  { id: 'P005', name: 'Custom Software Dev', description: 'Tailor-made software solutions to meet your specific needs.', price: 1299.99, image: PlaceHolderImages[4] },
  { id: 'P006', name: 'VoIP Phone Systems', description: 'Modern, flexible, and cost-effective communication systems.', price: 79.99, image: PlaceHolderImages[5] },
];
