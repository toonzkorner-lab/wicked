import Link from 'next/link';

export default function ReturnsPolicyPage() {
  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '100px 2rem 4rem 2rem', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="brand-font" style={{ fontSize: '3rem', color: 'var(--red-light)', textShadow: '0 0 20px rgba(244, 67, 54, 0.4)', marginBottom: '1rem' }}>
          REFUND & RETURN POLICY
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
          We want you to be completely satisfied. Here is how we handle returns and damaged items.
        </p>
      </div>

      <div className="solid-panel" style={{ padding: '3rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>General 14-Day Return Policy</h2>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            We accept returns of <strong>unused, unopened products in their original packaging</strong> within 14 days of the delivery date. If 14 days have passed since your purchase was delivered, unfortunately, we cannot offer you a refund or exchange.
          </p>
          <p style={{ color: '#ccc', lineHeight: '1.6', marginTop: '1rem' }}>
            To initiate a return, please <Link href="/contact" style={{ color: 'var(--green-light)', textDecoration: 'underline' }}>contact us</Link> with your order number and the reason for the return.
          </p>
        </section>

        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Strict Glass Policy</h2>
          <div style={{ borderLeft: '4px solid var(--red-primary)', paddingLeft: '1rem' }}>
            <p style={{ color: '#ccc', lineHeight: '1.6', marginBottom: '1rem' }}>
              <strong>Damaged Upon Arrival:</strong> We meticulously pack our glass pieces to survive the journey. However, accidents happen. You MUST inspect your glass piece immediately upon delivery. <strong>Any damages must be reported within 48 hours of delivery</strong> along with clear photos of the broken item and the shipping box.
            </p>
            <p style={{ color: '#ccc', lineHeight: '1.6' }}>
              <strong>Used Glass:</strong> For health and safety reasons, we <strong>ABSOLUTELY CANNOT</strong> accept returns on any glass pipes, water pipes, or accessories that have been used. If an item is returned and found to have any residue, smell, or signs of use, it will be destroyed immediately and no refund will be issued.
            </p>
          </div>
        </section>

        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Vapes & Electronics</h2>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            Defective vaporizers and electronic accessories can be exchanged within 14 days of delivery. After 14 days, all warranty claims must be processed directly through the product's manufacturer. Please keep your original packaging and warranty cards!
          </p>
          <p style={{ color: '#ccc', lineHeight: '1.6', marginTop: '1rem' }}>
            <em>Note: Disposable vapes are sold as-is. We can only replace disposable vapes if they are "dead on arrival" and reported within 48 hours.</em>
          </p>
        </section>

        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Consumables (Flower, Edibles, E-Liquids)</h2>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            Due to the nature of the products, all sales on consumables (THCA flower, gummies, e-liquids, etc.) are <strong>final</strong>. We do not accept returns or exchanges on these items under any circumstances for safety and sanitary reasons.
          </p>
        </section>

        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Refund Process</h2>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            Once your return is received and inspected, we will send you an email to notify you of the approval or rejection of your refund. If approved, your refund will be processed, and a credit will automatically be applied to your credit card or original method of payment within <strong>5-7 business days</strong>.
          </p>
        </section>

        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Return Shipping</h2>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            You will be responsible for paying your own shipping costs for returning your item, unless the return is due to our error (e.g., we sent you the wrong item). Original shipping costs are non-refundable. We strongly recommend using a trackable shipping service or purchasing shipping insurance.
          </p>
        </section>

      </div>

    </main>
  );
}
