import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Mail, Phone } from "lucide-react"

export default function StaffPage() {
  const staffMembers = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      title: "Professor & Department Head",
      department: "Computer Science",
      email: "sjohnson@faculty.edu",
      phone: "+234-1-123-4567",
      specialization: "Artificial Intelligence, Machine Learning",
      avatar: "/professor-sarah-johnson.jpg",
    },
    {
      id: 2,
      name: "Prof. Michael Chen",
      title: "Associate Professor",
      department: "Engineering",
      email: "mchen@faculty.edu",
      phone: "+234-1-234-5678",
      specialization: "Structural Engineering, CAD Design",
      avatar: "/professor-michael-chen.jpg",
    },
    {
      id: 3,
      name: "Dr. Adeyinka Okafor",
      title: "Lecturer",
      department: "Business Administration",
      email: "aokafor@faculty.edu",
      phone: "+234-1-345-6789",
      specialization: "Business Strategy, Entrepreneurship",
      avatar: "/professor-adeyinka-okafor.jpg",
    },
    {
      id: 4,
      name: "Prof. Emma Williams",
      title: "Senior Lecturer",
      department: "Liberal Arts",
      email: "ewilliams@faculty.edu",
      phone: "+234-1-456-7890",
      specialization: "Literature, Linguistics",
      avatar: "/professor-emma-williams.jpg",
    },
    {
      id: 5,
      name: "Dr. James Okoro",
      title: "Lecturer",
      department: "Sciences",
      email: "jokoro@faculty.edu",
      phone: "+234-1-567-8901",
      specialization: "Physics, Quantum Mechanics",
      avatar: "/professor-james-okoro.jpg",
    },
    {
      id: 6,
      name: "Dr. Fatima Hassan",
      title: "Associate Professor",
      department: "Healthcare & Medicine",
      email: "fhassan@faculty.edu",
      phone: "+234-1-678-9012",
      specialization: "Public Health, Epidemiology",
      avatar: "/professor-fatima-hassan.jpg",
    },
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
              <Link href="/staff" className="text-sm text-primary font-semibold">
                Staff
              </Link>
              <Link href="/news" className="text-sm hover:text-primary transition">
                News
              </Link>
              <Link href="/documents" className="text-sm hover:text-primary transition">
                Documents
              </Link>
              <Link href="/contact" className="text-sm hover:text-primary transition">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Staff Directory</h1>
          <p className="text-lg text-white/90 max-w-2xl">Meet our experienced and dedicated faculty members</p>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-muted/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input placeholder="Search by name or department..." className="pl-10" />
            </div>
            <Button variant="outline">Filter</Button>
          </div>
        </div>
      </section>

      {/* Staff Grid */}
      <section className="flex-1 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {staffMembers.map((staff) => (
              <div
                key={staff.id}
                className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition"
              >
                <img
                  src={staff.avatar || "/placeholder.svg"}
                  alt={staff.name}
                  className="w-full h-48 object-cover bg-muted"
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-primary mb-1">{staff.name}</h3>
                  <p className="text-secondary font-semibold text-sm mb-1">{staff.title}</p>
                  <p className="text-muted-foreground text-sm mb-3">{staff.department}</p>
                  <p className="text-xs text-muted-foreground mb-4">{staff.specialization}</p>

                  <div className="space-y-2 pt-4 border-t border-border">
                    <a
                      href={`mailto:${staff.email}`}
                      className="flex items-center gap-2 text-sm hover:text-primary transition"
                    >
                      <Mail className="w-4 h-4" />
                      {staff.email}
                    </a>
                    <a
                      href={`tel:${staff.phone}`}
                      className="flex items-center gap-2 text-sm hover:text-primary transition"
                    >
                      <Phone className="w-4 h-4" />
                      {staff.phone}
                    </a>
                  </div>
                </div>
              </div>
            ))}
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
