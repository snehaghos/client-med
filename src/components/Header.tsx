import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="w-full bg-white">
     
      <div className="bg-blue-700 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <a href="mailto:contact@example.com" className="hover:text-blue-200 transition">
              contact@example.com
            </a>
            <a href="tel:+15589554855" className="font-light hover:text-blue-200 transition">
              +1 5589 55488 55
            </a>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-200 transition font-light">f</a>
            <a href="#" className="hover:text-blue-200 transition font-light">t</a>
            <a href="#" className="hover:text-blue-200 transition font-light">in</a>
            <a href="#" className="hover:text-blue-200 transition font-light">ig</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-light text-gray-900">
            Clinic
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium transition">About</Link>
            <Link to="/services" className="text-gray-700 hover:text-blue-600 font-medium transition">Services</Link>
            <Link to="/departments" className="text-gray-700 hover:text-blue-600 font-medium transition">Departments</Link>
            <Link to="/doctors" className="text-gray-700 hover:text-blue-600 font-medium transition">Doctors</Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition">Contact</Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2 pt-4 border-t border-gray-200">
            <Link to="/" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">Home</Link>
            <Link to="/about" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">About</Link>
            <Link to="/services" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">Services</Link>
            <Link to="/departments" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">Departments</Link>
            <Link to="/doctors" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">Doctors</Link>
            <Link to="/contact" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">Contact</Link>
          </nav>
        )}
      </div>
    </header>
  )
}
