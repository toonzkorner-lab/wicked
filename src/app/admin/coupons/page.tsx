import { getCoupons, createCoupon } from '@/actions/coupons';
export const dynamic = 'force-dynamic';

import DeleteCouponButton from './DeleteCouponButton';

export default async function AdminCouponsPage() {
  const coupons = await getCoupons();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="brand-font" style={{ fontSize: '2rem' }}>Manage Coupons</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="solid-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
          <h2>Create New Promo Code</h2>
          <form action={async (formData) => { "use server"; await createCoupon(formData); }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Code (e.g. SAVE20)</label>
              <input type="text" name="code" required style={{ width: '100%', padding: '0.8rem', backgroundColor: '#222', border: '1px solid #444', color: 'white', borderRadius: '4px' }} />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Discount Type</label>
              <select name="discountType" style={{ width: '100%', padding: '0.8rem', backgroundColor: '#222', border: '1px solid #444', color: 'white', borderRadius: '4px' }}>
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount ($)</option>
              </select>
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Discount Value</label>
              <input type="number" name="discountValue" step="0.01" required style={{ width: '100%', padding: '0.8rem', backgroundColor: '#222', border: '1px solid #444', color: 'white', borderRadius: '4px' }} />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Expires At (Optional)</label>
                <input type="datetime-local" name="expiresAt" style={{ width: '100%', padding: '0.8rem', backgroundColor: '#222', border: '1px solid #444', color: 'white', borderRadius: '4px' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Minimum Spend ($)</label>
                <input type="number" name="minSpend" step="0.01" style={{ width: '100%', padding: '0.8rem', backgroundColor: '#222', border: '1px solid #444', color: 'white', borderRadius: '4px' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Usage Limit (Total Times)</label>
              <input type="number" name="usageLimit" style={{ width: '100%', padding: '0.8rem', backgroundColor: '#222', border: '1px solid #444', color: 'white', borderRadius: '4px' }} />
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input type="checkbox" name="isActive" id="isActive" defaultChecked style={{ width: '20px', height: '20px' }} />
                <label htmlFor="isActive">Active</label>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input type="checkbox" name="onePerUser" id="onePerUser" style={{ width: '20px', height: '20px' }} />
                <label htmlFor="onePerUser">One Per User</label>
              </div>
            </div>
            
            <button type="submit" style={{ backgroundColor: 'var(--green-primary)', color: 'black', padding: '0.8rem', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', marginTop: '1rem' }}>
              + Add Coupon
            </button>
          </form>
        </div>

        <div className="solid-panel" style={{ padding: '1.5rem', overflowX: 'auto' }}>
          <h2>Active & Inactive Codes</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem', minWidth: '600px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--panel-border)', textAlign: 'left' }}>
                <th style={{ padding: '1rem 0' }}>Code</th>
                <th style={{ padding: '1rem 0' }}>Discount</th>
                <th style={{ padding: '1rem 0' }}>Usage</th>
                <th style={{ padding: '1rem 0' }}>Limits</th>
                <th style={{ padding: '1rem 0' }}>Status</th>
                <th style={{ padding: '1rem 0' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((coupon) => (
                <tr key={coupon.id} style={{ borderBottom: '1px solid #222' }}>
                  <td style={{ padding: '1rem 0', fontWeight: 'bold', color: 'var(--green-primary)' }}>{coupon.code}</td>
                  <td style={{ padding: '1rem 0' }}>
                    {coupon.discountType === 'percentage' ? `${coupon.discountValue}% OFF` : `$${coupon.discountValue.toFixed(2)} OFF`}
                  </td>
                  <td style={{ padding: '1rem 0' }}>
                    {coupon.usageCount} {coupon.usageLimit ? `/ ${coupon.usageLimit}` : 'uses'}
                  </td>
                  <td style={{ padding: '1rem 0', fontSize: '0.85rem', color: '#ccc' }}>
                    {coupon.minSpend && <div>Min: ${coupon.minSpend}</div>}
                    {coupon.expiresAt && <div>Exp: {new Date(coupon.expiresAt).toLocaleDateString()}</div>}
                    {coupon.onePerUser && <div>1/user</div>}
                    {!coupon.minSpend && !coupon.expiresAt && !coupon.onePerUser && <span>None</span>}
                  </td>
                  <td style={{ padding: '1rem 0' }}>
                    {coupon.isActive ? <span style={{ color: 'var(--green-primary)' }}>Active</span> : <span style={{ color: 'var(--text-muted)' }}>Inactive</span>}
                  </td>
                  <td style={{ padding: '1rem 0' }}>
                    <DeleteCouponButton id={coupon.id} />
                  </td>
                </tr>
              ))}
              {coupons.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>No coupons found. Create one!</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
