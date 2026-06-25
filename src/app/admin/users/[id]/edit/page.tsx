import { getAllUsers } from '@/actions/auth';
import EditUserForm from './EditUserForm';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const users = await getAllUsers();
  return users.map(u => ({ id: u.id }));
}

export default async function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const users = await getAllUsers();
  const user = users.find(u => u.id === resolvedParams.id);
  
  if (!user) {
    notFound();
  }

  return <EditUserForm user={{ ...user, role: user.role as any, points: user.points }} />;
}
