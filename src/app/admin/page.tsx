import { getProducts } from '@/lib/data';
import { getOrders } from '@/actions/orders';
import styles from './page.module.css';
import Link from 'next/link';
import AdminChart from '@/components/AdminChart';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const products = await getProducts();
  const orders = await getOrders();
  
  const totalProducts = products.length;
  const totalOrders = orders.length;
  
  // Calculate real revenue
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  
  // Calculate inventory by category
  const categoryCounts = products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const aov = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // Group revenue by date for the chart
  const revenueByDate: Record<string, number> = {};
  orders.forEach(order => {
    // Only count non-cancelled/failed orders
    if (order.status !== 'cancelled') {
      const dateStr = new Date(order.date || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      revenueByDate[dateStr] = (revenueByDate[dateStr] || 0) + order.total;
    }
  });

  const chartData = Object.keys(revenueByDate).map(date => ({
    date,
    revenue: parseFloat(revenueByDate[date].toFixed(2))
  })).reverse(); // Reverse because orders are descending by date, so we want oldest to newest left-to-right

  // Calculate top selling products
  const productSales: Record<string, { name: string; sold: number; revenue: number }> = {};
  orders.forEach(order => {
    if (order.status !== 'cancelled') {
      order.items.forEach((item: any) => {
        const pId = item.product.id;
        if (!productSales[pId]) {
          productSales[pId] = { name: item.product.name, sold: 0, revenue: 0 };
        }
        productSales[pId].sold += item.quantity;
        productSales[pId].revenue += (item.quantity * item.product.price);
      });
    }
  });

  const topProducts = Object.values(productSales)
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className={styles.title} style={{ marginBottom: 0, left: 'auto', transform: 'none' }}>Dashboard Overview</h1>
        <Link href="/admin/products/new" style={{
          backgroundColor: 'var(--green-primary)',
          color: 'black',
          padding: '0.8rem 1.5rem',
          borderRadius: '4px',
          fontWeight: 'bold',
          textDecoration: 'none'
        }}>
          + Add Product
        </Link>
      </div>
      
      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} solid-panel`}>
          <h3>Total Products</h3>
          <p className={styles.statNumber}>{totalProducts}</p>
          <Link href="/admin/products" className={styles.statLink}>Manage Inventory &rarr;</Link>
        </div>
        
        <div className={`${styles.statCard} solid-panel`}>
          <h3>Total Orders</h3>
          <p className={styles.statNumber}>{totalOrders}</p>
          <Link href="/admin/orders" className={styles.statLink}>View Orders &rarr;</Link>
        </div>
        
        <div className={`${styles.statCard} solid-panel`}>
          <h3>Revenue</h3>
          <p className={styles.statNumber}>${totalRevenue.toFixed(2)}</p>
          <span className={styles.statLink}>All Time</span>
        </div>

        <div className={`${styles.statCard} solid-panel`}>
          <h3>Average Order Value</h3>
          <p className={styles.statNumber}>${aov.toFixed(2)}</p>
          <span className={styles.statLink}>All Time</span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
        <Link href="/admin/abandoned-carts" style={{ color: 'var(--red-light)', textDecoration: 'underline' }}>
          View Abandoned Carts &rarr;
        </Link>
      </div>

      {/* Analytics Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        <div className="solid-panel" style={{ padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--green-primary)' }}>Revenue Overview</h2>
          <AdminChart data={chartData} />
        </div>

        <div className="solid-panel" style={{ padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--gold-primary)' }}>Top Selling Products</h2>
          {topProducts.length === 0 ? (
            <p style={{ color: '#888' }}>No sales data yet.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {topProducts.map((p, i) => (
                <li key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>{p.name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#aaa' }}>{p.sold} units sold</div>
                  </div>
                  <div style={{ fontWeight: 'bold', color: 'var(--green-primary)' }}>
                    ${p.revenue.toFixed(2)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <h2 className={styles.sectionTitle}>Recent Orders</h2>
      <div className="solid-panel" style={{ marginBottom: '2rem', padding: '1rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--panel-border)' }}>
              <th style={{ padding: '0.5rem', textAlign: 'left', color: 'var(--green-primary)' }}>Order ID</th>
              <th style={{ padding: '0.5rem', textAlign: 'left', color: 'var(--green-primary)' }}>Date</th>
              <th style={{ padding: '0.5rem', textAlign: 'left', color: 'var(--green-primary)' }}>Status</th>
              <th style={{ padding: '0.5rem', textAlign: 'right', color: 'var(--green-primary)' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.slice(0, 5).map(order => (
              <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '0.5rem' }}>#{order.id.slice(-6).toUpperCase()}</td>
                <td style={{ padding: '0.5rem' }}>{new Date(order.date || Date.now()).toLocaleDateString()}</td>
                <td style={{ padding: '0.5rem' }}>
                  <span style={{ 
                    padding: '0.2rem 0.5rem', 
                    borderRadius: '4px', 
                    fontSize: '0.8rem',
                    background: order.status === 'completed' || order.status === 'delivered' ? 'rgba(0,200,83,0.2)' : 'rgba(255,193,7,0.2)',
                    color: order.status === 'completed' || order.status === 'delivered' ? 'var(--green-primary)' : 'var(--gold-primary)',
                    textTransform: 'capitalize'
                  }}>
                    {order.status}
                  </span>
                </td>
                <td style={{ padding: '0.5rem', textAlign: 'right' }}>${order.total.toFixed(2)}</td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={4} style={{ padding: '1rem', textAlign: 'center', color: '#888' }}>
                  No orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '3rem', marginBottom: '1rem' }}>
        <h2 className={styles.sectionTitle} style={{ margin: 0 }}>Recent Products</h2>
        <Link href="/admin/products" style={{ color: 'var(--green-primary)', textDecoration: 'underline' }}>
          Manage All Products &rarr;
        </Link>
      </div>
      <div className="solid-panel" style={{ marginBottom: '2rem', padding: '1rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--panel-border)' }}>
              <th style={{ padding: '0.5rem', textAlign: 'left', color: 'var(--green-primary)' }}>Name</th>
              <th style={{ padding: '0.5rem', textAlign: 'left', color: 'var(--green-primary)' }}>Category</th>
              <th style={{ padding: '0.5rem', textAlign: 'left', color: 'var(--green-primary)' }}>Price</th>
              <th style={{ padding: '0.5rem', textAlign: 'left', color: 'var(--green-primary)' }}>Inventory</th>
            </tr>
          </thead>
          <tbody>
            {products.slice(0, 5).map(product => (
              <tr key={product.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>{product.name}</td>
                <td style={{ padding: '0.5rem', textTransform: 'capitalize' }}>{product.category}</td>
                <td style={{ padding: '0.5rem' }}>${product.price.toFixed(2)}</td>
                <td style={{ padding: '0.5rem' }}>
                  <span style={{ color: product.inventory > 0 ? 'var(--green-primary)' : 'var(--red-primary)' }}>
                    {product.inventory > 0 ? `${product.inventory} in stock` : 'Out of stock'}
                  </span>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={4} style={{ padding: '1rem', textAlign: 'center', color: '#888' }}>
                  No products found. Add one!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <h2 className={styles.sectionTitle}>Inventory by Category</h2>
      <div className={`${styles.categoryCard} solid-panel`}>
        <ul className={styles.categoryList}>
          {Object.entries(categoryCounts).map(([category, count]) => (
            <li key={category}>
              <span className={styles.catName}>{category.charAt(0).toUpperCase() + category.slice(1)}</span>
              <span className={styles.catCount}>{count as number} Items</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
