import DashboardShell from '@/components/layout/DashboardShell';

export default function ClientDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell role="client">{children}</DashboardShell>;
}
