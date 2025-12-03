import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function DepartmentsPage() {
  const departments = [
    {
      id: 1,
      name: "Computer Science",
      description: "Advanced computing and software engineering programs",
      staff: 12,
      students: 450,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: 2,
      name: "Engineering",
      description: "Civil, mechanical, and electrical engineering disciplines",
      staff: 18,
      students: 680,
      color: "from-orange-500 to-orange-600",
    },
    {
      id: 3,
      name: "Business Administration",
      description: "Business, economics, and management studies",
      staff: 14,
      students: 520,
      color: "from-green-500 to-green-600",
    },
    {
      id: 4,
      name: "Liberal Arts",
      description: "Humanities, social sciences, and languages",
      staff: 16,
      students: 610,
      color: "from-purple-500 to-purple-600",
    },
    {
      id: 5,
      name: "Sciences",
      description: "Physics, chemistry, biology, and mathematics",
      staff: 15,
      students: 540,
      color: "from-red-500 to-red-600",
    },
    {
      id: 6,
      name: "Healthcare & Medicine",
      description: "Medical sciences and health professions",
      staff: 20,
      students: 380,
      color: "from-pink-500 to-pink-600",
    },
  ]

  return (
    <main className="flex flex-col min-h-screen">
      <Navigation currentPath="/departments" />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Departments</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Explore our diverse academic departments and discover excellence across all disciplines
          </p>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="flex-1 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept) => (
              <Link key={dept.id} href={`/departments/${dept.id}`} className="group">
                <article className="h-full bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className={`h-32 bg-gradient-to-br ${dept.color}`}></div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-secondary transition">
                      {dept.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">{dept.description}</p>
                    <div className="flex gap-6 text-sm mb-4">
                      <div>
                        <p className="font-semibold text-primary">{dept.staff}</p>
                        <p className="text-muted-foreground text-xs">Faculty Members</p>
                      </div>
                      <div>
                        <p className="font-semibold text-primary">{dept.students}</p>
                        <p className="text-muted-foreground text-xs">Students</p>
                      </div>
                    </div>
                    <div className="flex items-center text-secondary font-semibold text-sm group-hover:translate-x-1 transition">
                      Learn More <ChevronRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/20 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Want to Meet Our Faculty?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Browse our complete staff directory to find faculty members and their research interests
          </p>
          <Button asChild className="bg-secondary hover:bg-secondary/90">
            <Link href="/staff">View Staff Directory</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
