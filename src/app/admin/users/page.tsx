import { getAllUsers } from '@/actions/auth';
import Link from 'next/link';
import styles from '../products/page.module.css';

export default async function UsersPage() {
  const users = await getAllUsers();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>User Management</h1>
      </div>

      <div className="solid-panel" style={{ overflowX: 'auto' }}>
        <table className={styles.table} style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td className={styles.muted}>{user.id}</td>
                <td className={styles.productName}>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span style={{ 
                    padding: '0.2rem 0.5rem', 
                    borderRadius: '4px',
                    backgroundColor: user.role === 'owner' ? 'var(--red-dark)' : 
                                     user.role === 'manager' ? 'rgba(0,100,255,0.3)' :
                                     user.role === 'admin' ? 'rgba(0,255,0,0.2)' : 'rgba(255,255,255,0.1)'
                  }}>
                    {user.role}
                  </span>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td className={styles.actionsCell}>
                  <Link href={`/admin/users/${user.id}/edit`} className={styles.editBtn}>
                    Edit Role
                  </Link>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
