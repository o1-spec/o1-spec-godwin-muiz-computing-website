import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export default function AboutPage() {
  const values = [
    { title: "Excellence", description: "Commitment to high academic and professional standards" },
    { title: "Integrity", description: "Ethical conduct and honesty in all endeavors" },
    { title: "Innovation", description: "Pioneering research and forward-thinking education" },
    { title: "Inclusivity", description: "Welcoming diverse perspectives and backgrounds" },
    { title: "Community", description: "Collaboration and mutual support among faculty and students" },
    { title: "Impact", description: "Creating meaningful contributions to society" },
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
              <Link href="/about" className="text-sm text-primary font-semibold">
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Our Faculty</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            A legacy of academic excellence, research innovation, and commitment to student success
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-primary">Our Mission</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                We are dedicated to providing world-class education that prepares students for success in an
                ever-changing global landscape. Through rigorous academics, groundbreaking research, and a commitment to
                excellence, we empower our students to become leaders in their fields.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our faculty comprises internationally recognized scholars and practitioners who are deeply invested in
                their students' intellectual and professional development. We foster an environment of curiosity,
                collaboration, and innovation.
              </p>
            </div>
            <img
              src="/placeholder.svg?key=8x3fm"
              alt="Faculty Building"
              className="rounded-lg w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-primary">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-lg border border-border">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-primary mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">By The Numbers</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-2">50+</p>
              <p className="text-white/90">Years of Excellence</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">2,500+</p>
              <p className="text-white/90">Faculty Members</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">35,000+</p>
              <p className="text-white/90">Active Students</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">100+</p>
              <p className="text-white/90">Research Projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-primary">Our History</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  year: "1974",
                  title: "Foundation",
                  desc: "Our faculty was established with a vision to provide quality higher education.",
                },
                {
                  year: "1985",
                  title: "Expansion",
                  desc: "We expanded our academic programs to include engineering and sciences.",
                },
                {
                  year: "2000",
                  title: "Research Center",
                  desc: "Opened our state-of-the-art research center for advanced studies.",
                },
                {
                  year: "2020",
                  title: "Digital Innovation",
                  desc: "Successfully transitioned to hybrid learning with advanced technologies.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="text-right w-24">
                    <p className="text-2xl font-bold text-secondary">{item.year}</p>
                  </div>
                  <div className="flex-1 pb-8 border-l-2 border-secondary pl-6">
                    <h3 className="font-bold text-lg text-primary mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore our programs, meet our faculty, and discover how we can help you achieve your goals
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild className="bg-secondary hover:bg-secondary/90">
              <Link href="/departments">Explore Programs</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Get in Touch</Link>
            </Button>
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
