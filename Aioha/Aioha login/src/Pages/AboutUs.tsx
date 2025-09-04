export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6">
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl font-bold mb-6 text-gray-800">About Parselwala</h1>
        <p className="text-lg text-gray-600 mb-4">
          Welcome to <span className="font-semibold">Parselwala</span> – your trusted
          online shopping partner. We started with one simple mission: 
          <span className="italic"> to make online shopping fast, affordable, and reliable.</span>
        </p>
        <p className="text-lg text-gray-600 mb-6">
          At Parselwala, we focus on bringing you top-quality products, 
          smooth delivery, and excellent customer service. Whether you're buying 
          daily essentials or gifting something special, we’ve got you covered.
        </p>

        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Why Choose Us?</h2>
        <ul className="text-left text-gray-700 space-y-2">
          <li>✅ Fast & reliable delivery</li>
          <li>✅ Affordable and transparent pricing</li>
          <li>✅ Customer-first support</li>
          <li>✅ Trusted by hundreds of happy customers</li>
        </ul>
      </div>
    </div>
  );
}

