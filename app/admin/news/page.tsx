"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Menu, LogOut, Home, Newspaper, FileText, Users, Settings, Plus, Edit, Trash2 } from "lucide-react"
import { useState } from "react"

export default function AdminNews() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const newsList = [
    {
      id: 1,
      title: "New Research Lab Opens",
      author: "Dr. Sarah Johnson",
      date: "2024-12-15",
      status: "Published",
    },
    {
      id: 2,
      title: "Faculty Awards Announced",
      author: "Administration",
      date: "2024-12-10",
      status: "Published",
    },
    {
      id: 3,
      title: "International Expansion",
      author: "Prof. Michael Chen",
      date: "2024-12-05",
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
                  item.href === "/admin/news" ? "bg-secondary text-white" : "text-muted-foreground hover:bg-muted"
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
            <h2 className="text-2xl font-bold text-primary">Manage News</h2>
            <Button className="bg-secondary hover:bg-secondary/90 gap-2">
              <Plus className="w-4 h-4" />
              Create News Post
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8">
          {/* Search and Filter */}
          <div className="mb-6 flex gap-4">
            <Input placeholder="Search news posts..." className="flex-1" />
            <Button variant="outline">Filter</Button>
          </div>

          {/* News Table */}
          <div className="bg-white rounded-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Title</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Author</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Status</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-primary">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {newsList.map((news, idx) => (
                    <tr
                      key={news.id}
                      className={`border-b border-border hover:bg-muted/20 transition ${
                        idx === newsList.length - 1 ? "border-0" : ""
                      }`}
                    >
                      <td className="px-6 py-4">
                        <p className="font-medium text-primary">{news.title}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{news.author}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{news.date}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded text-xs font-semibold ${
                            news.status === "Published"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {news.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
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
          </div>
        </div>
      </div>
    </main>
  )
}
