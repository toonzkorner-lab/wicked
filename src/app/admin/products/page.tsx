import { getProducts } from '@/lib/data';
export const dynamic = 'force-dynamic';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import DeleteButton from './DeleteButton';

export default async function AdminProducts() {
  const productList = await getProducts();

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Manage Products</h1>
        <Link href="/admin/products/new" className={styles.addBtn}>+ Add New Product</Link>
      </div>

      <div className="solid-panel" style={{ overflowX: 'auto' }}>
        <table className={styles.table} style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {productList.map((product) => (
              <tr key={product.id}>
                <td>
                  <Image src={product.image} alt={product.name} className={styles.productImg} width={50} height={50} />
                </td>
                <td className={styles.productName}>{product.name}</td>
                <td>{product.category} ({product.subcategory})</td>
                <td>${product.price.toFixed(2)}</td>
                <td className={styles.actionsCell}>
                  <Link href={`/admin/products/${product.id}/edit`} className={styles.editBtn}>
                    Edit
                  </Link>
                  <DeleteButton productId={product.id} />
                </td>
              </tr>
            ))}
            {productList.length === 0 && (
              <tr>
                <td colSpan={5} className={styles.emptyState}>No products found. Add one!</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
