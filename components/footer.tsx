import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 py-8 border-t border-charcoal-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6 mb-6 text-sm">
          {/* Branding Services */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-white">Branding Services</h3>
            <ul className="space-y-1">
              <li className="text-gray-300">• Logo Design, Redesign</li>
              <li className="text-gray-300">• Brand Guidelines</li>
              <li className="text-gray-300">• Graphic Design</li>
              <li className="text-gray-300">• Advertisements</li>
            </ul>
          </div>

          {/* Website Services */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-white">Website Services</h3>
            <ul className="space-y-1">
              <li className="text-gray-300">• Web Design, Redesign</li>
              <li className="text-gray-300">• Web development</li>
              <li className="text-gray-300">• Content creation</li>
              <li className="text-gray-300">• Website Management</li>
            </ul>
          </div>

          {/* Marketing Services */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-white">Marketing Services</h3>
            <ul className="space-y-1">
              <li className="text-gray-300">• Copywriting</li>
              <li className="text-gray-300">• Photo and Videography</li>
              <li className="text-gray-300">• Social Media Management</li>
              <li className="text-gray-300">• Campaign Management</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-charcoal-800 pt-4 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <Link href="/" className="text-white flex items-center">
              <Image src="/logo-v8.png" alt="V8 Logo" width={80} height={40} className="h-8 md:h-10 w-auto" />
            </Link>
          </div>

          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-yellow transition-colors">
              <Facebook className="h-4 w-4" />
              <span className="sr-only">Facebook</span>
            </a>
            <a href="#" className="text-gray-400 hover:text-yellow transition-colors">
              <Twitter className="h-4 w-4" />
              <span className="sr-only">Twitter</span>
            </a>
            <a href="#" className="text-gray-400 hover:text-yellow transition-colors">
              <Instagram className="h-4 w-4" />
              <span className="sr-only">Instagram</span>
            </a>
            <a href="#" className="text-gray-400 hover:text-yellow transition-colors">
              <Linkedin className="h-4 w-4" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="https://t.me/NegaritDigital" className="text-gray-400 hover:text-yellow transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M21.5 4.5L2.5 12.5L11.5 14.5L14.5 21.5L21.5 4.5Z"></path>
                <path d="M11.5 14.5L14.5 21.5"></path>
                <path d="M11.5 14.5L17 9"></path>
              </svg>
              <span className="sr-only">Telegram</span>
            </a>
          </div>
        </div>

        <div className="text-center mt-4 text-gray-500 text-xs">
          © {new Date().getFullYear()} ነጋሪት Digitals. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
