export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-[var(--color-primary)] mb-8">
        About Farmer Marketplace
      </h1>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
        <p className="text-gray-700 leading-relaxed">
          Farmer Value-Added Product Marketplace is a platform designed to support farmers in converting agricultural crops into value-added products such as processed food items and handmade goods. We connect farmers with buyers and promote rural entrepreneurship through technology.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">What We Offer</h2>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-[var(--color-primary)]">✓</span>
            Direct connection between farmers and buyers
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[var(--color-primary)]">✓</span>
            Support for processed foods and handmade goods
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[var(--color-primary)]">✓</span>
            Technology-driven rural entrepreneurship
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[var(--color-primary)]">✓</span>
            Transparent and fair marketplace
          </li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Platform Features</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg mb-2">For Farmers</h3>
            <p>Add products, manage inventory, receive orders, and interact with buyers.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg mb-2">For Buyers</h3>
            <p>Browse products, add to cart, place orders, and leave feedback.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg mb-2">For Admins</h3>
            <p>Manage users, monitor orders, and oversee platform analytics.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg mb-2">Secure & Simple</h3>
            <p>Role-based access with a clean, intuitive interface.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
