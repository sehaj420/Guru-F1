import Link from 'next/link';

export default function Sidebar() {
  return (
    <div className="flex h-screen flex-col justify-between border-r border-gray-800 bg-gray-900 w-64 text-white">
      <div className="px-6 py-8">
        <h2 className="text-2xl font-bold tracking-tighter">FRK Enterprise</h2>
        <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">Management System</p>

        <nav className="mt-10 flex flex-col space-y-2">
          <Link href="/" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-800 hover:text-white font-medium">
            Dashboard
          </Link>
          <Link href="/production" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-800 hover:text-white font-medium">
            Production
          </Link>
          <Link href="/sales" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-800 hover:text-white font-medium">
            Sales
          </Link>
          <Link href="/expenses" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-800 hover:text-white font-medium">
            Expenses
          </Link>
          <Link href="/reports" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-800 hover:text-white font-medium">
            Reports
          </Link>
        </nav>
      </div>

      <div className="px-6 py-4 border-t border-gray-800">
        <p className="text-xs text-gray-500">© 2024 FRK Manufacturing</p>
      </div>
    </div>
  );
}
