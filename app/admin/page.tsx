"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff } from "lucide-react"

export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission would happen here
    console.log("Login attempt:", { email, password })
  }

  return (
    <main className="flex flex-col min-h-screen bg-gradient-to-br from-primary to-primary/80">
      {/* Header */}
      <div className="flex justify-between items-center p-6">
        <Link href="/" className="text-xl font-bold text-white">
          Faculty Admin
        </Link>
      </div>

      {/* Login Container */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-lg shadow-xl p-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Admin Login</h1>
            <p className="text-muted-foreground mb-8">Sign in to access the faculty administration panel</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Email Address</label>
                <Input
                  type="email"
                  placeholder="admin@faculty.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Password</label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-primary"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="w-4 h-4 rounded" />
                  <span className="text-muted-foreground">Remember me</span>
                </label>
                <a href="#" className="text-sm text-secondary hover:text-secondary/80">
                  Forgot password?
                </a>
              </div>

              <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold">
                Sign In
              </Button>
            </form>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-center text-sm text-muted-foreground">
                Back to{" "}
                <Link href="/" className="text-secondary hover:text-secondary/80 font-semibold">
                  Faculty Website
                </Link>
              </p>
            </div>
          </div>

          {/* Security Info */}
          <div className="mt-8 bg-white/10 rounded-lg p-4 backdrop-blur">
            <p className="text-white text-sm">
              This is a secure administration area. Only authorized personnel should access this page.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
