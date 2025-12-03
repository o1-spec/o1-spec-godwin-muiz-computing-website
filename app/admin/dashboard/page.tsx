"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Menu,
  LogOut,
  Home,
  FileText,
  Users,
  Newspaper,
  Settings,
  ChevronRight,
  Plus,
  Edit,
  Trash2,
} from "lucide-react"
import { useState } from "react"

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const recentContent = [
    {
      id: 1,
      title: "New Research Lab Opens in Computer Science Wing",
      type: "News",
      date: "December 15, 2024",
      status: "Published",
    },
    {
      id: 2,
      title: "Faculty Handbook & Policies",
      type: "Document",
      date: "December 10, 2024",
      status: "Published",
    },
    {
      id: 3,
      title: "Campus Safety Update",
      type: "News",
      date: "December 8, 2024",
      status: "Draft",
    },
  ]

  return (
    <main className="flex h-screen bg-muted/20">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-white border-r border-border transition-all duration-300 flex flex-col`}
      >
        <div className="p-6 border-b border-border flex justify-between items-center">
          <div className={sidebarOpen ? "block" : "hidden"}>
            <h1 className="text-lg font-bold text-primary">Faculty</h1>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-muted rounded-lg">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {[
            { icon: Home, label: "Dashboard", href: "/admin/dashboard" },
            { icon: Newspaper, label: "News", href: "/admin/news" },
            { icon: FileText, label: "Documents", href: "/admin/documents" },
            { icon: Users, label: "Staff", href: "/admin/staff" },
            { icon: Settings, label: "Settings", href: "/admin/settings" },
          ].map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  item.href === "/admin/dashboard" ? "bg-secondary text-white" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <Icon className="w-5 h-5" />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <Link href="/">
            <Button
              variant="outline"
              className={`w-full flex items-center justify-center gap-2 ${!sidebarOpen && "p-0"}`}
            >
              <LogOut className="w-4 h-4" />
              {sidebarOpen && <span>Logout</span>}
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Top Bar */}
        <div className="bg-white border-b border-border px-8 py-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-primary">Dashboard</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center font-semibold">
                  AD
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-primary">Admin User</p>
                  <p className="text-xs text-muted-foreground">admin@faculty.edu</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {[
              { label: "Total News", value: "24", color: "bg-blue-500" },
              { label: "Documents", value: "56", color: "bg-green-500" },
              { label: "Staff Members", value: "98", color: "bg-orange-500" },
              { label: "Active Users", value: "12", color: "bg-purple-500" },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-lg border border-border p-6">
                <div className={`w-12 h-12 ${stat.color} rounded-lg mb-4`}></div>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Recent Content */}
          <div className="bg-white rounded-lg border border-border">
            <div className="flex justify-between items-center p-6 border-b border-border">
              <h3 className="text-lg font-bold text-primary">Recent Content</h3>
              <Link href="/admin/news">
                <Button className="bg-secondary hover:bg-secondary/90 gap-2">
                  <Plus className="w-4 h-4" />
                  New Post
                </Button>
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Title</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Type</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Status</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-primary">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentContent.map((item, idx) => (
                    <tr
                      key={item.id}
                      className={`border-b border-border hover:bg-muted/20 transition ${
                        idx === recentContent.length - 1 ? "border-0" : ""
                      }`}
                    >
                      <td className="px-6 py-4">
                        <p className="font-medium text-primary">{item.title}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{item.type}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{item.date}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded text-xs font-semibold ${
                            item.status === "Published"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button className="p-2 hover:bg-muted rounded transition">
                            <Edit className="w-4 h-4 text-secondary" />
                          </button>
                          <button className="p-2 hover:bg-muted rounded transition">
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 border-t border-border">
              <Link
                href="/admin/news"
                className="flex items-center gap-2 text-secondary hover:text-primary transition font-semibold text-sm"
              >
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
