export default function Help() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6">
      <div className="max-w-3xl w-full">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Help & FAQs</h1>

        <div className="space-y-6">
          {/* Shipping */}
          <div>
            <h2 className="text-xl font-semibold mb-2 text-gray-700">🚚 Orders & Shipping</h2>
            <p className="text-gray-600">Delivery usually takes 3-5 business days. You can track your order in the "My Orders" section.</p>
          </div>

          {/* Payments */}
          <div>
            <h2 className="text-xl font-semibold mb-2 text-gray-700">💳 Payments</h2>
            <p className="text-gray-600">We accept credit/debit cards, UPI, and wallets. All payments are secured with encryption.</p>
          </div>

          {/* Returns */}
          <div>
            <h2 className="text-xl font-semibold mb-2 text-gray-700">↩️ Returns & Refunds</h2>
            <p className="text-gray-600">You can return products within 7 days of delivery. Refunds will be processed within 5 business days.</p>
          </div>

          {/* Support */}
          <div>
            <h2 className="text-xl font-semibold mb-2 text-gray-700">📞 Customer Support</h2>
            <p className="text-gray-600">Need more help? <a href="/contact" className="text-purple-600 font-medium">Contact Us</a>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
