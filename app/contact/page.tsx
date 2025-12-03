import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: "123 University Avenue, Lagos, Nigeria",
    },
    {
      icon: Phone,
      title: "Phone",
      details: "+234-1-123-4567 / +234-1-123-4568",
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@faculty.edu",
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: "Monday - Friday: 8:00 AM - 5:00 PM",
    },
  ]

  const departments = [
    { name: "Computer Science", email: "cs@faculty.edu" },
    { name: "Engineering", email: "engineering@faculty.edu" },
    { name: "Business Administration", email: "business@faculty.edu" },
    { name: "Liberal Arts", email: "arts@faculty.edu" },
    { name: "Sciences", email: "sciences@faculty.edu" },
    { name: "Healthcare & Medicine", email: "medicine@faculty.edu" },
  ]

  return (
    <main className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-xl font-bold text-primary">
              Faculty
            </Link>
            <div className="hidden md:flex gap-6">
              <Link href="/about" className="text-sm hover:text-primary transition">
                About
              </Link>
              <Link href="/departments" className="text-sm hover:text-primary transition">
                Departments
              </Link>
              <Link href="/staff" className="text-sm hover:text-primary transition">
                Staff
              </Link>
              <Link href="/news" className="text-sm hover:text-primary transition">
                News
              </Link>
              <Link href="/documents" className="text-sm hover:text-primary transition">
                Documents
              </Link>
              <Link href="/contact" className="text-sm text-primary font-semibold">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Have questions? We'd love to hear from you. Contact us anytime.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, i) => {
              const Icon = info.icon
              return (
                <div
                  key={i}
                  className="bg-white border border-border rounded-lg p-8 text-center hover:shadow-lg transition"
                >
                  <Icon className="w-8 h-8 text-secondary mx-auto mb-4" />
                  <h3 className="font-bold text-primary mb-2">{info.title}</h3>
                  <p className="text-muted-foreground text-sm">{info.details}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form and Department Links */}
      <section className="flex-1 py-16 md:py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white border border-border rounded-lg p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">First Name</label>
                    <Input placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Last Name</label>
                    <Input placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Email</label>
                  <Input type="email" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Subject</label>
                  <Input placeholder="What is this about?" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Message</label>
                  <textarea
                    className="w-full h-32 px-4 py-2 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-secondary"
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-white">Send Message</Button>
              </form>
            </div>

            {/* Department Contacts */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">Department Contacts</h2>
              <div className="space-y-4">
                {departments.map((dept, i) => (
                  <div key={i} className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition">
                    <h3 className="font-bold text-primary mb-2">{dept.name}</h3>
                    <a
                      href={`mailto:${dept.email}`}
                      className="text-secondary hover:text-primary transition flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      {dept.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-8">Visit Us</h2>
          <div className="rounded-lg overflow-hidden border border-border h-96 bg-muted flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-secondary mx-auto mb-4" />
              <p className="text-muted-foreground">Interactive map will be displayed here</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white py-12">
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
    </main>
  )
}
