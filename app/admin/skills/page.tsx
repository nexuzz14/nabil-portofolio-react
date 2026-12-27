"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/utils/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Pencil, Trash2, X, Save, ArrowUp, ArrowDown } from "lucide-react"

interface Skill {
  id: string
  name: string
  category: string
  display_order?: number
}

const CATEGORY_PRESETS = ["Backend", "Frontend", "Database & Cloud", "Tools & Testing"]

export default function AdminSkills() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [currentSkill, setCurrentSkill] = useState<Partial<Skill>>({})

  useEffect(() => {
    fetchSkills()
  }, [])

  async function fetchSkills() {
    setLoading(true)
    const { data } = await createClient()
      .from("skills")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: true })
    if (data) setSkills(data)
    setLoading(false)
  }

  const handleAddNew = () => {
    setCurrentSkill({
      name: "",
      category: "Backend",
      display_order: skills.length + 1,
    })
    setIsEditing(true)
  }

  const handleEdit = (skill: Skill) => {
    setCurrentSkill(skill)
    setIsEditing(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this skill?")) {
      await createClient().from("skills").delete().eq("id", id)
      fetchSkills()
    }
  }

  const handleMoveInCategory = async (category: string, index: number, direction: -1 | 1) => {
    const catSkills = skills.filter((s) => s.category === category)
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= catSkills.length) return

    const reorderedCat = [...catSkills]
    const temp = reorderedCat[index]
    reorderedCat[index] = reorderedCat[targetIndex]
    reorderedCat[targetIndex] = temp

    // Rebuild full ordered list preserving category order
    const categories = Array.from(new Set(skills.map((s) => s.category)))
    const nextAll: Skill[] = []
    categories.forEach((cat) => {
      if (cat === category) {
        nextAll.push(...reorderedCat)
      } else {
        nextAll.push(...skills.filter((s) => s.category === cat))
      }
    })

    const withOrder = nextAll.map((item, i) => ({ ...item, display_order: i + 1 }))
    setSkills(withOrder)

    const supabase = createClient()
    await Promise.all(
      withOrder.map((item) =>
        supabase.from("skills").update({ display_order: item.display_order }).eq("id", item.id)
      )
    )
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()

    const { id, created_at, ...rest } = currentSkill as any
    const payload = {
      name: (rest.name || "").trim(),
      category: (rest.category || "").trim(),
      display_order: Number(rest.display_order ?? skills.length + 1),
    }

    try {
      if (currentSkill.id) {
        const { error } = await createClient()
          .from("skills")
          .update(payload)
          .eq("id", currentSkill.id)
        if (error) throw error
      } else {
        const { error } = await createClient().from("skills").insert([payload])
        if (error) throw error
      }

      setIsEditing(false)
      fetchSkills()
    } catch (error: any) {
      console.error("Error saving skill:", error)
      alert("Failed to save skill: " + error.message)
    }
  }

  if (loading && !isEditing) {
    return (
      <div className="flex justify-center p-12">
        <div className="animate-spin w-7 h-7 border-t-2 border-primary rounded-full" />
      </div>
    )
  }

  if (isEditing) {
    return (
      <div className="bg-card border border-border/70 rounded-xl p-6 max-w-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">
            {currentSkill.id ? "Edit Skill" : "Add New Skill"}
          </h2>
          <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <Label>Skill Name</Label>
            <Input
              value={currentSkill.name || ""}
              onChange={(e) => setCurrentSkill({ ...currentSkill, name: e.target.value })}
              placeholder="e.g. Laravel, NestJS, PostgreSQL"
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Category</Label>
            <Input
              value={currentSkill.category || ""}
              onChange={(e) => setCurrentSkill({ ...currentSkill, category: e.target.value })}
              required
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {CATEGORY_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCurrentSkill({ ...currentSkill, category: preset })}
                  className="font-mono text-[10px] px-2 py-0.5 rounded border border-border/70 bg-muted/40 hover:border-primary/50 hover:text-primary transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <Save className="w-4 h-4 mr-2" /> Save Skill
            </Button>
          </div>
        </form>
      </div>
    )
  }

  const groupedSkills = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = []
      acc[skill.category].push(skill)
      return acc
    },
    {} as Record<string, Skill[]>
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Skills</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage and reorder your technical skills by category.
          </p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="w-4 h-4 mr-2" /> Add Skill
        </Button>
      </div>

      <div className="grid gap-6">
        {Object.entries(groupedSkills).map(([category, catSkills]) => (
          <div key={category} className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground border-b border-border/60 pb-2">
              {category} ({catSkills.length})
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {catSkills.map((skill, idx) => (
                <div
                  key={skill.id}
                  className="flex items-center justify-between p-3 bg-card border border-border/70 rounded-lg group hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => handleMoveInCategory(category, idx, -1)}
                        disabled={idx === 0}
                        className="text-muted-foreground hover:text-foreground disabled:opacity-25"
                        aria-label="Move up"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveInCategory(category, idx, 1)}
                        disabled={idx === catSkills.length - 1}
                        className="text-muted-foreground hover:text-foreground disabled:opacity-25"
                        aria-label="Move down"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-medium text-sm truncate">{skill.name}</span>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => handleEdit(skill)}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:text-destructive"
                      onClick={() => handleDelete(skill.id)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {skills.length === 0 && (
          <div className="text-center p-12 border border-dashed border-border/60 rounded-xl text-muted-foreground">
            No skills found. Click &quot;Add Skill&quot; to create one.
          </div>
        )}
      </div>
    </div>
  )
}
