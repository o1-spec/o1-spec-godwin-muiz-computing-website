import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FileText, Download, Search } from "lucide-react"

export default function DocumentsPage() {
  const documents = [
    {
      id: 1,
      title: "Academic Calendar 2024-2025",
      category: "Academic",
      date: "September 1, 2024",
      size: "2.4 MB",
      format: "PDF",
      department: "Administration",
    },
    {
      id: 2,
      title: "Faculty Handbook & Policies",
      category: "Policies",
      date: "August 15, 2024",
      size: "5.8 MB",
      format: "PDF",
      department: "Human Resources",
    },
    {
      id: 3,
      title: "Research Guidelines and Standards",
      category: "Research",
      date: "July 20, 2024",
      size: "3.2 MB",
      format: "PDF",
      department: "Research Office",
    },
    {
      id: 4,
      title: "Student Admission Requirements",
      category: "Academic",
      date: "June 10, 2024",
      size: "1.9 MB",
      format: "PDF",
      department: "Admissions",
    },
    {
      id: 5,
      title: "Curriculum Framework 2024",
      category: "Academic",
      date: "May 30, 2024",
      size: "4.1 MB",
      format: "PDF",
      department: "Academic Affairs",
    },
    {
      id: 6,
      title: "IT Security and Data Protection Policy",
      category: "Security",
      date: "May 1, 2024",
      size: "2.7 MB",
      format: "PDF",
      department: "IT Department",
    },
    {
      id: 7,
      title: "Finance and Budget Guidelines",
      category: "Finance",
      date: "April 15, 2024",
      size: "3.5 MB",
      format: "PDF",
      department: "Finance Office",
    },
    {
      id: 8,
      title: "Campus Safety and Emergency Procedures",
      category: "Safety",
      date: "March 20, 2024",
      size: "2.1 MB",
      format: "PDF",
      department: "Campus Security",
    },
    {
      id: 9,
      title: "Environmental Sustainability Report",
      category: "Sustainability",
      date: "February 28, 2024",
      size: "6.3 MB",
      format: "PDF",
      department: "Facilities",
    },
  ]

  const categories = ["All", "Academic", "Policies", "Research", "Security", "Finance", "Safety", "Sustainability"]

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
              <Link href="/documents" className="text-sm text-primary font-semibold">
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Documents & Resources</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Access important documents, policies, guidelines, and resources
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="bg-muted/20 py-8 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input placeholder="Search documents..." className="pl-10" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={cat === "All" ? "default" : "outline"}
                className={cat === "All" ? "bg-secondary hover:bg-secondary/90" : ""}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Table */}
      <section className="flex-1 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden md:block">
            <div className="bg-white border border-border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-primary">Document</th>
                    <th className="px-6 py-4 text-left font-semibold text-primary">Category</th>
                    <th className="px-6 py-4 text-left font-semibold text-primary">Department</th>
                    <th className="px-6 py-4 text-left font-semibold text-primary">Date</th>
                    <th className="px-6 py-4 text-left font-semibold text-primary">Size</th>
                    <th className="px-6 py-4 text-center font-semibold text-primary">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((doc, idx) => (
                    <tr
                      key={doc.id}
                      className={`border-b border-border hover:bg-muted/20 transition ${idx === documents.length - 1 ? "border-0" : ""}`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-secondary" />
                          <span className="font-medium text-primary">{doc.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block bg-muted text-primary px-3 py-1 rounded text-sm">
                          {doc.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{doc.department}</td>
                      <td className="px-6 py-4 text-muted-foreground text-sm">{doc.date}</td>
                      <td className="px-6 py-4 text-muted-foreground text-sm">{doc.size}</td>
                      <td className="px-6 py-4 text-center">
                        <button className="inline-block p-2 hover:bg-muted rounded transition">
                          <Download className="w-5 h-5 text-secondary hover:text-primary transition" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile View */}
          <div className="md:hidden space-y-4">
            {documents.map((doc) => (
              <div key={doc.id} className="bg-white border border-border rounded-lg p-4 hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-secondary mt-1" />
                    <div>
                      <h3 className="font-semibold text-primary">{doc.title}</h3>
                      <span className="inline-block bg-muted text-primary px-2 py-1 rounded text-xs mt-2">
                        {doc.category}
                      </span>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-muted rounded transition">
                    <Download className="w-5 h-5 text-secondary" />
                  </button>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>{doc.department}</p>
                  <div className="flex justify-between">
                    <span>{doc.date}</span>
                    <span>{doc.size}</span>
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
