export function TopNav() {
  return (
    <nav className="flex items-center justify-between p-4 bg-white border-b shadow-sm">
      <div className="text-xl font-bold text-gray-800">My Shopify App</div>
      <ul className="flex gap-4">
        <li>
          <a href="/" className="text-blue-600 hover:underline">
            Home
          </a>
        </li>
        <li>
          <a href="/products" className="text-gray-600 hover:text-blue-600">
            Products
          </a>
        </li>
      </ul>
    </nav>
  );
}
