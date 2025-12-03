import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowRight } from "lucide-react"

export default function NewsPage() {
  const news = [
    {
      id: 1,
      title: "New Research Lab Opens in Computer Science Wing",
      excerpt:
        "Our state-of-the-art AI and machine learning research facility has officially opened, featuring cutting-edge equipment and collaborative workspaces.",
      date: "December 15, 2024",
      author: "Dr. Sarah Johnson",
      category: "Research",
      image: "/modern-research-lab-with-computers-and-equipment.jpg",
    },
    {
      id: 2,
      title: "Faculty Awards Announced for 2024",
      excerpt:
        "Recognizing outstanding contributions to teaching, research, and community service. Six faculty members honored for their excellence.",
      date: "December 10, 2024",
      author: "Administration",
      category: "Awards",
      image: "/award-ceremony-with-people-celebrating.jpg",
    },
    {
      id: 3,
      title: "International Student Exchange Program Expansion",
      excerpt:
        "Faculty announces expansion of exchange programs with 5 new partner universities in Asia and Africa for 2025.",
      date: "December 5, 2024",
      author: "Prof. Michael Chen",
      category: "Announcements",
      image: "/diverse-students-studying-together-around-globe.jpg",
    },
    {
      id: 4,
      title: "New Scholarship Initiative for Underprivileged Students",
      excerpt:
        "A new comprehensive scholarship program providing full tuition coverage and mentorship for 50 deserving students annually.",
      date: "November 28, 2024",
      author: "Administration",
      category: "Scholarships",
      image: "/students-with-books-and-graduation-caps.jpg",
    },
    {
      id: 5,
      title: "Faculty Conference on Digital Transformation 2025",
      excerpt:
        "Join us for our annual conference exploring the latest trends in digital education and technology integration in academia.",
      date: "November 20, 2024",
      author: "Dr. Adeyinka Okafor",
      category: "Events",
      image: "/conference-hall-with-people-presenting.jpg",
    },
    {
      id: 6,
      title: "Sustainability Initiative: Campus Goes Green",
      excerpt:
        "Faculty commits to carbon neutrality by 2030 through renewable energy, waste reduction, and eco-friendly campus practices.",
      date: "November 15, 2024",
      author: "Environmental Committee",
      category: "Sustainability",
      image: "/green-campus-with-solar-panels-and-trees.jpg",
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
              <Link href="/staff" className="text-sm hover:text-primary transition">
                Staff
              </Link>
              <Link href="/news" className="text-sm text-primary font-semibold">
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Faculty News & Updates</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Stay informed about the latest announcements, research breakthroughs, and events
          </p>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8">Featured Story</h2>
            <div className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition">
              <div className="grid md:grid-cols-2">
                <img
                  src={news[0].image || "/placeholder.svg"}
                  alt={news[0].title}
                  className="w-full h-80 object-cover"
                />
                <div className="p-8 flex flex-col justify-center">
                  <span className="inline-block bg-secondary text-white px-3 py-1 rounded text-sm font-semibold w-fit mb-4">
                    {news[0].category}
                  </span>
                  <h3 className="text-2xl font-bold text-primary mb-4">{news[0].title}</h3>
                  <p className="text-muted-foreground mb-6">{news[0].excerpt}</p>
                  <div className="flex gap-6 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {news[0].date}
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {news[0].author}
                    </div>
                  </div>
                  <Button asChild className="bg-secondary hover:bg-secondary/90 w-fit">
                    <Link href={`/news/${news[0].id}`}>Read Full Story</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* News Grid */}
          <div>
            <h2 className="text-2xl font-bold mb-8">Latest Stories</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.slice(1).map((item) => (
                <Link key={item.id} href={`/news/${item.id}`}>
                  <div className="group bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all h-full">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition"
                    />
                    <div className="p-6">
                      <span className="inline-block bg-muted text-primary px-2 py-1 rounded text-xs font-semibold mb-3">
                        {item.category}
                      </span>
                      <h3 className="font-bold text-primary mb-2 group-hover:text-secondary transition line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{item.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{item.date}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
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
