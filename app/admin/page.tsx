"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  MessageSquare,
} from "lucide-react"
import { createClient } from "@/utils/supabase/client"
import Link from "next/link"

interface RecentMessage {
  id: string
  name: string
  email: string
  message: string
  created_at: string
}

export default function AdminDashboard() {
  const [counts, setCounts] = useState({
    projects: 0,
    experience: 0,
    skills: 0,
    certificates: 0,
    education: 0,
    messages: 0,
  })
  const [recentMessages, setRecentMessages] = useState<RecentMessage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchOverview() {
      try {
        const supabase = createClient()
        const [
          projectsReq,
          experienceReq,
          skillsReq,
          certificatesReq,
          educationReq,
          messagesReq,
          latestMsgReq,
        ] = await Promise.all([
          supabase.from("projects").select("*", { count: "exact", head: true }),
          supabase.from("experiences").select("*", { count: "exact", head: true }),
          supabase.from("skills").select("*", { count: "exact", head: true }),
          supabase.from("certificates").select("*", { count: "exact", head: true }),
          supabase.from("education").select("*", { count: "exact", head: true }),
          supabase.from("messages").select("*", { count: "exact", head: true }),
          supabase
            .from("messages")
            .select("id, name, email, message, created_at")
            .order("created_at", { ascending: false })
            .limit(3),
        ])

        setCounts({
          projects: projectsReq.count || 0,
          experience: experienceReq.count || 0,
          skills: skillsReq.count || 0,
          certificates: certificatesReq.count || 0,
          education: educationReq.count || 0,
          messages: messagesReq.count || 0,
        })
        if (latestMsgReq.data) setRecentMessages(latestMsgReq.data)
      } catch (error) {
        console.error("Error fetching overview:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchOverview()
  }, [])

  const stats = [
    { label: "Projects", count: counts.projects, icon: FolderGit2, href: "/admin/projects" },
    { label: "Experience", count: counts.experience, icon: Briefcase, href: "/admin/experience" },
    { label: "Skills", count: counts.skills, icon: Code2, href: "/admin/skills" },
    { label: "Certificates", count: counts.certificates, icon: Award, href: "/admin/certificates" },
    { label: "Education", count: counts.education, icon: GraduationCap, href: "/admin/education" },
    { label: "Messages", count: counts.messages, icon: MessageSquare, href: "/admin/messages" },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-7 h-7 border-t-2 border-primary rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-1">
            OVERVIEW
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Portfolio Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage content synced to Supabase and reflected live on nabilcf.my.id.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/profile"
            className="px-3.5 py-2 rounded-lg border border-border/80 bg-card text-xs font-medium hover:bg-muted/60 transition-colors"
          >
            Edit Profile
          </Link>
          <Link
            href="/admin/projects"
            className="px-3.5 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
          >
            Manage Projects
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="group">
            <Card className="border-border bg-card dark:bg-card/70 shadow-sm shadow-slate-200/60 dark:shadow-none hover:border-primary/40 hover:shadow-md dark:hover:shadow-none transition-all">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <stat.icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent className="flex items-end justify-between">
                <div className="text-3xl font-bold tabular-nums">{stat.count}</div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent Messages */}
      <div className="rounded-xl border border-border bg-card dark:bg-card/60 p-5 sm:p-6 shadow-sm shadow-slate-200/60 dark:shadow-none">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold">Recent Contact Messages</h2>
          <Link
            href="/admin/messages"
            className="text-xs font-mono text-primary hover:underline inline-flex items-center gap-1"
          >
            View all <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        {recentMessages.length === 0 ? (
          <p className="text-sm text-muted-foreground">No messages yet.</p>
        ) : (
          <div className="divide-y divide-border/50">
            {recentMessages.map((msg) => (
              <div key={msg.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-foreground">
                    {msg.name}{" "}
                    <span className="font-mono text-muted-foreground">({msg.email})</span>
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                    {new Date(msg.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground line-clamp-1 mt-1">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
