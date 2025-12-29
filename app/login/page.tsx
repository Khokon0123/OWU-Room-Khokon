"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { PageTransition } from "@/src/components/motion/page-transition"
import { FadeIn } from "@/src/components/motion/fade-in"
import { SlideUp } from "@/src/components/motion/slide-up"
import { Building2, LogIn, ChevronDown } from "lucide-react"
import type { UserRole } from "@/src/lib/auth/roles"

const ROLES: { value: UserRole; label: string; description: string }[] = [
  {
    value: "STUDENT",
    label: "Student",
    description: "Create and manage booking requests",
  },
  {
    value: "FACULTY",
    label: "Faculty",
    description: "Create and manage booking requests",
  },
  {
    value: "ADMIN",
    label: "Admin",
    description: "Full access including room management",
  },
]

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [role, setRole] = useState<UserRole>("STUDENT")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const result = await signIn("credentials", {
        email,
        role,
        redirect: false,
      })

      if (result?.error) {
        setError("Invalid credentials. Please try again.")
        setIsLoading(false)
        return
      }

      // Redirect to dashboard on success
      router.push("/dashboard")
      router.refresh()
    } catch (error) {
      setError("An error occurred. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <div 
      className="flex items-center justify-center fixed inset-0"
      style={{
        width: "100vw",
        height: "100vh",
        backgroundImage: "url('/rs129111-220418-owu-165-highres-scr.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        margin: 0,
        padding: 0,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}
    >
      <PageTransition className="w-full max-w-md mx-auto px-4">
        <div className="w-full">
          <div className="text-center space-y-4 mb-6">
            <div className="flex justify-center">
              <div className="rounded-full p-3" style={{ backgroundColor: "rgba(204, 0, 0, 0.1)" }}>
                <Building2 className="h-8 w-8" style={{ color: "#CC0000" }} />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ color: "#FFFFFF" }}>Sign in (Demo)</h1>
              <p className="mt-2 text-sm" style={{ color: "#FFFFFF" }}>
                Choose a role to continue with demo authentication
              </p>
            </div>
          </div>
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <FadeIn>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium" style={{ color: "#FFFFFF" }}>
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@university.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                    className="bg-white/20 backdrop-blur-sm border-white/50 text-white placeholder:text-white/70"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                      backdropFilter: "blur(10px)",
                      borderColor: "rgba(255, 255, 255, 0.5)",
                      color: "#FFFFFF",
                    }}
                  />
                </div>
              </FadeIn>

              <SlideUp delay={0.1}>
                <div className="space-y-2">
                  <label htmlFor="role" className="text-sm font-medium" style={{ color: "#FFFFFF" }}>
                    Role
                  </label>
                  <div className="relative">
                    <select
                      id="role"
                      value={role}
                      onChange={(e) => setRole(e.target.value as UserRole)}
                      disabled={isLoading}
                      required
                      className="flex h-10 w-full appearance-none rounded-md border px-3 py-2 text-sm pr-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-200"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.2)",
                        backdropFilter: "blur(10px)",
                        borderColor: "rgba(255, 255, 255, 0.5)",
                        color: "#FFFFFF",
                      }}
                    >
                      {ROLES.map((r) => (
                        <option key={r.value} value={r.value} style={{ backgroundColor: "#333", color: "#FFFFFF" }}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 pointer-events-none" style={{ color: "#FFFFFF" }} />
                  </div>
                  <p className="text-xs" style={{ color: "#FFFFFF" }}>
                    {ROLES.find((r) => r.value === role)?.description}
                  </p>
                </div>
              </SlideUp>

              {error && (
                <FadeIn>
                  <div className="rounded-md border p-3" style={{ backgroundColor: "rgba(220, 38, 38, 0.2)", borderColor: "rgba(220, 38, 38, 0.5)" }}>
                    <p className="text-sm" style={{ color: "#FFFFFF" }}>{error}</p>
                  </div>
                </FadeIn>
              )}

              <SlideUp delay={0.2}>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading || !email || !role}
                  style={{ backgroundColor: "#CC0000" }}
                >
                  {isLoading ? (
                    "Signing in..."
                  ) : (
                    <>
                      <LogIn className="mr-2 h-4 w-4" />
                      Sign In
                    </>
                  )}
                </Button>
              </SlideUp>

              <p className="text-xs text-center" style={{ color: "#FFFFFF" }}>
                This is a demo authentication system. In production, this will
                use OWU SSO.
              </p>
            </form>
          </div>
        </div>
      </PageTransition>
    </div>
  )
}

