import { getOrders } from '@/actions/orders';
export const dynamic = 'force-dynamic';
import styles from './page.module.css';
import OrderStatusSelect from '@/components/OrderStatusSelect';
import DeleteOrderButton from './DeleteOrderButton';

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Manage Orders</h1>
      </div>

      <div className="solid-panel" style={{ overflowX: 'auto' }}>
        <table className={styles.table} style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className={styles.orderId}>{order.id}</td>
                <td>{new Date(order.date).toLocaleDateString()}</td>
                <td>
                  <div>{order.shippingDetails.name}</div>
                  <div className={styles.muted}>{order.shippingDetails.city}, {order.shippingDetails.state}</div>
                </td>
                <td className={styles.total}>
                  ${order.total.toFixed(2)}
                  {order.couponCode && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--green-primary)', marginTop: '4px' }}>
                      Promo: {order.couponCode}
                    </div>
                  )}
                </td>
                <td>
                  <OrderStatusSelect orderId={order.id} initialStatus={order.status} />
                </td>
                <td>
                  {/* Future feature: View Details */}
                  <button className={styles.viewBtn}>View</button>
                  <DeleteOrderButton orderId={order.id} />
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={6} className={styles.emptyState}>No orders yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
