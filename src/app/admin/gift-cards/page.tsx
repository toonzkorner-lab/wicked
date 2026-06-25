import { getAdminGiftCards } from '@/actions/admin-giftcards';
export const dynamic = 'force-dynamic';
import styles from './page.module.css';
import GenerateForm from './GenerateForm';

export default async function AdminGiftCards() {
  const giftCards = await getAdminGiftCards();

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Manage Gift Cards</h1>
      </div>

      <div className="solid-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem', color: 'white' }}>Generate New Gift Card</h2>
        <GenerateForm />
      </div>

      <div className="solid-panel" style={{ overflowX: 'auto' }}>
        <table className={styles.table} style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
          <thead>
            <tr>
              <th>Code</th>
              <th>Current Balance</th>
              <th>Created At</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {giftCards.map((card) => (
              <tr key={card.id}>
                <td style={{ fontFamily: 'monospace', fontWeight: 'bold', color: 'var(--green-primary)' }}>{card.code}</td>
                <td>${card.balance.toFixed(2)}</td>
                <td>{card.createdAt.toLocaleDateString()}</td>
                <td>
                  <span style={{ 
                    padding: '0.2rem 0.5rem', 
                    borderRadius: '4px', 
                    fontSize: '0.8rem',
                    backgroundColor: card.balance > 0 ? 'rgba(0,200,83,0.1)' : 'rgba(255,255,255,0.1)',
                    color: card.balance > 0 ? 'var(--green-primary)' : 'var(--text-muted)'
                  }}>
                    {card.balance > 0 ? 'Active' : 'Empty'}
                  </span>
                </td>
              </tr>
            ))}
            {giftCards.length === 0 && (
              <tr>
                <td colSpan={4} className={styles.emptyState}>No gift cards generated yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
