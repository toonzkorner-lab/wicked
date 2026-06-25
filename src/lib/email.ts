import { Resend } from 'resend';

// Use environment variable for API key, or fallback to mock behavior
const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

// Helper to wrap content in a beautiful dark-mode template
function wrapHtml(title: string, content: string) {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
      body { margin: 0; padding: 0; background-color: #0d0d0d; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #ffffff; }
      .container { max-width: 600px; margin: 0 auto; background-color: #141414; border-radius: 8px; overflow: hidden; margin-top: 40px; margin-bottom: 40px; border: 1px solid #333; }
      .header { background: linear-gradient(135deg, #00c853 0%, #111111 100%); padding: 30px 20px; text-align: center; }
      .header h1 { margin: 0; color: #ffffff; font-size: 28px; font-weight: 900; letter-spacing: 2px; text-transform: uppercase; }
      .content { padding: 30px; line-height: 1.6; color: #e0e0e0; }
      .content h2 { color: #d4af37; margin-top: 0; font-size: 22px; }
      .order-table { width: 100%; border-collapse: collapse; margin-top: 20px; margin-bottom: 20px; }
      .order-table th { text-align: left; padding: 12px; border-bottom: 1px solid #333; color: #888; text-transform: uppercase; font-size: 12px; letter-spacing: 1px; }
      .order-table td { padding: 15px 12px; border-bottom: 1px solid #222; }
      .total-row td { border-bottom: none; border-top: 2px solid #333; font-weight: bold; font-size: 18px; color: #00c853; }
      .footer { background-color: #0a0a0a; padding: 20px; text-align: center; color: #666; font-size: 12px; border-top: 1px solid #222; }
      .btn { display: inline-block; background-color: #d4af37; color: #000; text-decoration: none; padding: 12px 24px; border-radius: 4px; font-weight: bold; margin-top: 20px; text-transform: uppercase; letter-spacing: 1px; }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h1>Wicked Smokes</h1>
      </div>
      <div class="content">
        ${content}
      </div>
      <div class="footer">
        <p>Stay wicked.</p>
        <p>&copy; ${new Date().getFullYear()} Wicked Smokes. All rights reserved.</p>
      </div>
    </div>
  </body>
  </html>
  `;
}

export async function sendOrderReceipt(email: string, orderId: string, total: number, name: string, items: any[] = []) {
  const shortId = orderId.slice(-6).toUpperCase();
  const subject = `Wicked Smokes - Order Receipt #${shortId}`;
  
  let itemsHtml = '';
  if (items && items.length > 0) {
    itemsHtml = `
      <table class="order-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th style="text-align: right;">Price</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(item => `
            <tr>
              <td>
                <div style="font-weight: bold;">${item.product.name}</div>
                ${item.product.selectedVariant ? `<div style="font-size: 12px; color: #888;">Variant: ${item.product.selectedVariant.name}</div>` : ''}
                ${item.product.isSubscription ? `<div style="font-size: 12px; color: #00c853;">🔄 Subscribe & Save (10% Off)</div>` : ''}
              </td>
              <td>${item.quantity}</td>
              <td style="text-align: right;">$${((item.price || item.product.price) * item.quantity).toFixed(2)}</td>
            </tr>
          `).join('')}
          <tr class="total-row">
            <td colspan="2" style="text-align: right;">Total Paid</td>
            <td style="text-align: right;">$${total.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    `;
  }

  const content = `
    <h2>Thank you for your order, ${name}!</h2>
    <p>We've successfully received your order <strong>#${shortId}</strong>. We're packing it up and getting it ready to ship.</p>
    
    <div style="background: #1a1a1a; padding: 20px; border-radius: 8px; margin: 30px 0;">
      <h3 style="margin-top: 0; color: #fff;">Order Summary</h3>
      ${itemsHtml}
    </div>
    
    <p>You'll receive another email as soon as your package ships. If you have any questions, simply reply to this email!</p>
    <center>
      <a href="https://wickedsmokes.com/profile" class="btn">View Order Status</a>
    </center>
  `;

  const html = wrapHtml(subject, content);

  if (resend) {
    try {
      await resend.emails.send({
        from: 'orders@wickedsmokes.com',
        to: email,
        subject,
        html,
      });
    } catch (error) {
      console.error("Failed to send Resend email:", error);
    }
  } else {
    mockEmailLog(email, subject, html);
  }
}

export async function sendSubscriptionConfirmation(email: string, name: string, productName: string, variantName?: string | null) {
  const subject = `Wicked Smokes - Subscription Confirmed`;
  
  const content = `
    <h2>Welcome to the Club, ${name}!</h2>
    <p>Your Subscribe & Save plan has been successfully activated.</p>
    
    <div style="background: rgba(0, 200, 83, 0.1); border: 1px solid #00c853; padding: 20px; border-radius: 8px; margin: 30px 0;">
      <h3 style="margin-top: 0; color: #00c853; display: flex; align-items: center; gap: 10px;">
        <span>🔄</span> Active Subscription
      </h3>
      <p style="font-size: 18px; margin-bottom: 5px;"><strong>${productName}</strong></p>
      ${variantName ? `<p style="color: #888; margin-top: 0;">Variant: ${variantName}</p>` : ''}
      <p>Delivery Frequency: <strong>Monthly</strong></p>
    </div>
    
    <p>You will automatically save 10% on every order. Your card will be billed right before each shipment.</p>
    <p>You can manage, pause, or cancel your subscription at any time directly from your account profile.</p>
    <center>
      <a href="https://wickedsmokes.com/profile" class="btn">Manage Subscriptions</a>
    </center>
  `;

  const html = wrapHtml(subject, content);

  if (resend) {
    try {
      await resend.emails.send({
        from: 'orders@wickedsmokes.com',
        to: email,
        subject,
        html,
      });
    } catch (error) {
      console.error("Failed to send Resend email:", error);
    }
  } else {
    mockEmailLog(email, subject, html);
  }
}

export async function sendOrderStatusUpdate(email: string, orderId: string, status: string, name: string) {
  const shortId = orderId.slice(-6).toUpperCase();
  const subject = `Wicked Smokes - Order Update #${shortId}`;
  
  let statusMessage = `Your order status has been updated to: <strong>${status.toUpperCase()}</strong>.`;
  if (status === 'shipped') {
    statusMessage = `Great news! Your order has been <strong>shipped</strong> and is on its way to you right now. Keep an eye out for it!`;
  } else if (status === 'delivered') {
    statusMessage = `Your order has been <strong>delivered</strong>. Time to enjoy!`;
  }

  const content = `
    <h2>Order Update</h2>
    <p>Hi ${name},</p>
    <p>${statusMessage}</p>
    <div style="background: #1a1a1a; padding: 15px; border-radius: 4px; border-left: 4px solid #d4af37; margin: 20px 0;">
      <p style="margin: 0; font-family: monospace;">Order ID: #${shortId}</p>
    </div>
  `;

  const html = wrapHtml(subject, content);

  if (resend) {
    try {
      await resend.emails.send({
        from: 'orders@wickedsmokes.com',
        to: email,
        subject,
        html,
      });
    } catch (error) {
      console.error("Failed to send Resend email:", error);
    }
  } else {
    mockEmailLog(email, subject, html);
  }
}

function mockEmailLog(email: string, subject: string, html: string) {
  console.log("\n================ [MOCK EMAIL SENT] ================");
  console.log(`To: ${email}`);
  console.log(`Subject: ${subject}`);
  console.log(html);
  console.log("===================================================\n");
}

export async function sendGiftCardEmail(email: string, code: string, amount: number) {
  const subject = `Wicked Smokes - You Received a $${amount} Gift Card!`;
  
  const content = `
    <h2>You've Received a Gift Card!</h2>
    <p>A digital gift card for Wicked Smokes has been generated for you.</p>
    
    <div style="background: #1a1a1a; padding: 30px; border-radius: 8px; margin: 30px 0; text-align: center; border: 2px dashed #d4af37;">
      <h3 style="margin-top: 0; color: #d4af37; text-transform: uppercase; letter-spacing: 2px;">Gift Card Value</h3>
      <p style="font-size: 36px; font-weight: bold; color: #fff; margin: 10px 0;">$${amount.toFixed(2)}</p>
      
      <p style="color: #888; font-size: 14px; text-transform: uppercase; margin-top: 20px;">Your Code</p>
      <div style="background: rgba(0,0,0,0.5); padding: 15px; font-size: 24px; font-family: monospace; color: #00c853; font-weight: bold; letter-spacing: 4px; border-radius: 4px; display: inline-block;">
        ${code}
      </div>
    </div>
    
    <p>To redeem this gift card, simply enter the code above during checkout.</p>
    <center>
      <a href="https://wickedsmokes.com" class="btn">Shop Now</a>
    </center>
  `;

  const html = wrapHtml(subject, content);

  if (resend) {
    try {
      await resend.emails.send({
        from: 'orders@wickedsmokes.com',
        to: email,
        subject,
        html,
      });
    } catch (error) {
      console.error("Failed to send Resend email:", error);
    }
  } else {
    mockEmailLog(email, subject, html);
  }
}
