import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navigation currentPath="/" />

      {/* Hero Section */}
      <section className="flex-1 bg-gradient-to-br from-primary to-primary/80 text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Welcome to Our Faculty</h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto text-balance">
            Discover excellence in education, research, and academic achievement
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild className="bg-secondary hover:bg-secondary/90">
              <Link href="/departments">Explore Departments</Link>
            </Button>
            <Button asChild variant="outline" className="text-white border-white hover:bg-white/10 bg-transparent">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">Our Highlights</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Expert Faculty", description: "Highly qualified and experienced educators" },
              { title: "Quality Education", description: "Rigorous academic programs and research" },
              { title: "Student Support", description: "Comprehensive resources for student success" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-lg border border-border hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-primary mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join Us?</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Explore our departments and meet our dedicated faculty members
          </p>
          <Button asChild className="bg-secondary hover:bg-secondary/90 text-white">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
