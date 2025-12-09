import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-28">
          
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image src="/nevralenils.png" alt="Nevrale Nils | NODE Logo" width={286} height={240} className="h-20 w-auto" priority/>
            <div className="ml-8  hover:text-cyan-900 transition font-medium text-2xl">NODE</div>
          </Link>

          {/* Lenker */}
          <div className="md:flex space-x-8">
            <Link href="/" className=" hover:text-cyan-900 transition font-medium text-2xl">
              HJEM
            </Link>
            <Link href="/om" className="hover:text-cyan-900 transition font-medium text-2xl">
              OM
            </Link>
            <Link href="/arrangementer" className="hover:text-cyan-900 transition font-medium text-2xl">
              ARRANGEMENTER
            </Link>
            <a href="https://node.myspreadshop.no/all" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-900 transition font-medium text-2xl">
              MERCH
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}