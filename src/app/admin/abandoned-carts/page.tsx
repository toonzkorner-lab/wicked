import { getAbandonedCarts } from '@/actions/cart';
import styles from '../page.module.css';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function AbandonedCartsPage() {
  const carts = await getAbandonedCarts();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className={styles.title} style={{ marginBottom: 0, left: 'auto', transform: 'none' }}>Abandoned Carts</h1>
        <Link href="/admin" className={styles.statLink}>
          &larr; Back to Dashboard
        </Link>
      </div>

      <div className="solid-panel" style={{ overflowX: 'auto' }}>
        <table className={styles.table} style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--panel-border)' }}>
              <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--green-primary)' }}>User</th>
              <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--green-primary)' }}>Email</th>
              <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--green-primary)' }}>Last Updated</th>
              <th style={{ padding: '1rem', textAlign: 'right', color: 'var(--green-primary)' }}>Value</th>
              <th style={{ padding: '1rem', textAlign: 'right', color: 'var(--green-primary)' }}>Items</th>
            </tr>
          </thead>
          <tbody>
            {carts.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No abandoned carts right now.
                </td>
              </tr>
            ) : (
              carts.map((cart: any) => {
                const parsed = JSON.parse(cart.cartData);
                const value = parsed.reduce((sum: number, item: any) => sum + (item.product.price * item.quantity), 0);
                const count = parsed.reduce((sum: number, item: any) => sum + item.quantity, 0);

                return (
                  <tr key={cart.id} style={{ borderBottom: '1px solid var(--panel-border)' }}>
                    <td style={{ padding: '1rem' }}>{cart.user.name}</td>
                    <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{cart.user.email}</td>
                    <td style={{ padding: '1rem' }}>{new Date(cart.updatedAt).toLocaleString()}</td>
                    <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 'bold' }}>${value.toFixed(2)}</td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>{count}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
