import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-charcoal text-white py-12" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold mb-4">Faculty</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-secondary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-secondary transition">
                  About
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Academics</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/departments" className="hover:text-secondary transition">
                  Departments
                </Link>
              </li>
              <li>
                <Link href="/staff" className="hover:text-secondary transition">
                  Staff
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/news" className="hover:text-secondary transition">
                  News
                </Link>
              </li>
              <li>
                <Link href="/documents" className="hover:text-secondary transition">
                  Documents
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" className="hover:text-secondary transition">
                  Get in Touch
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-sm text-white/70">
          <p>&copy; 2025 Faculty Website. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
