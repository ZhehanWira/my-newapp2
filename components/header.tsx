import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-brown text-soft-brown py-4 sticky top-0">
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl text-white font-bold">
          Wira
        </Link>

        <ul className="flex space-x-4">
          <li>
            <Link href="/" className="px-6 py-2 rounded-1xl rounded hover:text-black hover:bg-white text-white">Home</Link>
          </li>
          <li>
            <Link href="/portofolio" className="px-6 py-2 rounded  hover:text-black hover:bg-white text-white">Portfolio</Link>
          </li>
          <li>
            <Link href="/blog" className="px-6 py-2 rounded  hover:text-black hover:bg-white text-whitek">Blog</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;