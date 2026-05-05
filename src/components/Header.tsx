import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu, X, Facebook, Twitter, Linkedin, Instagram, ChevronDown } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false) // ✅ added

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
            <a href="#" className="hover:text-blue-200 transition"><Facebook size={14} /></a>
            <a href="#" className="hover:text-blue-200 transition"><Twitter size={14} /></a>
            <a href="#" className="hover:text-blue-200 transition"><Linkedin size={14} /></a>
            <a href="#" className="hover:text-blue-200 transition"><Instagram size={14} /></a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-light text-gray-900">
            Clinic
          </Link>

          <nav className="hidden md:flex gap-8 relative">
            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium transition">About</Link>
            <Link to="/gallery" className="text-gray-700 hover:text-blue-600 font-medium transition">Gallery</Link>

            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="text-gray-700 hover:text-blue-600 font-medium flex items-center gap-1"
              >
                Services
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${
                    isDropdownOpen ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <ul className="absolute left-0 mt-2 w-64 bg-white border border-gray-200 rounded shadow-lg z-20">
                  <li>
                    <Link to="/services/$department" params={{ department: 'neurology' }} className="block px-4 py-2 hover:bg-gray-50 font-semibold text-blue-700">Neurology</Link>
                  </li>
                  <li>
                    <Link to="/services/$department" params={{ department: 'surgery' }} className="block px-4 py-2 hover:bg-gray-50 font-semibold text-blue-700">Surgery</Link>
                  </li>
                  <li>
                    <Link to="/services/$department" params={{ department: 'dental-care' }} className="block px-4 py-2 hover:bg-gray-50 font-semibold text-blue-700">Dental Care</Link>
                  </li>
                  <li>
                    <Link to="/services/$department" params={{ department: 'ophthalmology' }} className="block px-4 py-2 hover:bg-gray-50 font-semibold text-blue-700">Ophthalmology</Link>
                  </li>
                  <li>
                    <Link to="/services/$department" params={{ department: 'cardiology' }} className="block px-4 py-2 hover:bg-gray-50 font-semibold text-blue-700">Cardiology</Link>
                  </li>
                </ul>
              )}
            </div>

            <Link to="/departments" className="text-gray-700 hover:text-blue-600 font-medium transition">Departments</Link>
            <Link to="/doctors" className="text-gray-700 hover:text-blue-600 font-medium transition">Doctors</Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition">Contact</Link>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2 pt-4 border-t border-gray-200">
            <Link to="/" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">Home</Link>
            <Link to="/about" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">About</Link>
            <Link to="/gallery" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">Gallery</Link>

            {/* ❗ kept your mobile dropdown SAME */}
            <details>
              <summary className="block text-gray-700 hover:text-blue-600 py-2 font-medium cursor-pointer select-none">
                Services <span className="ml-1">▼</span>
              </summary>
              <ul className="pl-4 pb-2">
                <li className="py-1">
                  <Link to="/services/$department" params={{ department: 'neurology' }} className="font-semibold text-blue-700">Neurology</Link>
                </li>
                <li className="py-1">
                  <Link to="/services/$department" params={{ department: 'surgery' }} className="font-semibold text-blue-700">Surgery</Link>
                </li>
                <li className="py-1">
                  <Link to="/services/$department" params={{ department: 'dental-care' }} className="font-semibold text-blue-700">Dental Care</Link>
                </li>
                <li className="py-1">
                  <Link to="/services/$department" params={{ department: 'ophthalmology' }} className="font-semibold text-blue-700">Ophthalmology</Link>
                </li>
                <li className="py-1">
                  <Link to="/services/$department" params={{ department: 'cardiology' }} className="font-semibold text-blue-700">Cardiology</Link>
                </li>
              </ul>
            </details>

            <Link to="/departments" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">Departments</Link>
            <Link to="/doctors" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">Doctors</Link>
            <Link to="/contact" className="block text-gray-700 hover:text-blue-600 py-2 font-medium">Contact</Link>
          </nav>
        )}
      </div>
    </header>
  )
}