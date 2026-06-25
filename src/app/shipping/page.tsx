import Link from 'next/link';

export default function ShippingPolicyPage() {
  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '100px 2rem 4rem 2rem', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="brand-font" style={{ fontSize: '3rem', color: 'var(--red-light)', textShadow: '0 0 20px rgba(244, 67, 54, 0.4)', marginBottom: '1rem' }}>
          SHIPPING POLICY
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
          Everything you need to know about getting your order delivered fast and securely.
        </p>
      </div>

      <div className="solid-panel" style={{ padding: '3rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Order Processing Time</h2>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            All orders are typically processed and shipped within <strong>1-2 business days</strong> (excluding weekends and holidays) after receiving your order confirmation email. You will receive another notification when your order has shipped, including a tracking number.
          </p>
        </section>

        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Domestic Shipping Rates & Estimates</h2>
          <p style={{ color: '#ccc', lineHeight: '1.6', marginBottom: '1rem' }}>
            Shipping charges for your order will be calculated and displayed at checkout. We offer:
          </p>
          <ul style={{ color: '#ccc', paddingLeft: '1.5rem', lineHeight: '1.6' }}>
            <li><strong>Standard Shipping:</strong> 3-5 business days</li>
            <li><strong>Expedited Shipping:</strong> 1-3 business days</li>
            <li><strong>Free Standard Shipping:</strong> On all orders over $100 within the continental US!</li>
          </ul>
        </section>

        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Adult Signature Requirement</h2>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            Due to federal and state regulations, <strong>an Adult Signature (21+) is required upon delivery</strong> for packages containing certain products, including vapes and tobacco alternatives. The delivery carrier will verify the age of the recipient at the door. Please ensure someone 21 or older is available to sign for the package.
          </p>
        </section>

        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>State Restrictions</h2>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            Certain products, such as THCA flower or specific vaping devices, may be restricted in your state. We strictly adhere to all local laws and will automatically cancel and refund any items in your cart that cannot be legally shipped to your provided address.
          </p>
        </section>

        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>P.O. Boxes & APO/FPO Addresses</h2>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            While we do ship to P.O. boxes via USPS for many items, large glass pieces or high-value orders requiring adult signatures may require a physical street address. We currently do not ship to APO/FPO addresses.
          </p>
        </section>

        <section>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>Discreet Packaging</h2>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            We respect your privacy. All orders are shipped in plain, unmarked boxes or standard carrier envelopes. The return label will simply read "Fulfillment Center" or our corporate LLC, with no mention of "Wicked Smokes" or the contents inside.
          </p>
        </section>

      </div>

      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
        <p style={{ color: '#aaa', marginBottom: '1rem' }}>Questions about a specific shipment?</p>
        <Link href="/contact" style={{ color: 'var(--green-light)', textDecoration: 'underline' }}>
          Contact our support team
        </Link>
      </div>
    </main>
  );
}
