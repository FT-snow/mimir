import { v } from "convex/values"
import { mutation, query, action } from "./_generated/server"
import { api } from "./_generated/api"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export const list = query({
  args: { workspaceId: v.id("workspaces") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("papers")
      .withIndex("by_workspace", (q) => q.eq("workspaceId", args.workspaceId))
      .order("desc")
      .collect()
  },
})

export const get = query({
  args: { id: v.id("papers") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id)
  },
})

export const createPaper = mutation({
  args: {
    title: v.string(),
    authors: v.array(v.string()),
    year: v.optional(v.number()),
    abstract: v.optional(v.string()),
    workspaceId: v.id("workspaces"),
  },
  handler: async (ctx, args) => {
    const now = Date.now()
    return await ctx.db.insert("papers", {
      title: args.title,
      authors: args.authors,
      year: args.year,
      abstract: args.abstract,
      content: "",
      status: "uploading",
      fileUrl: undefined,
      workspaceId: args.workspaceId,
      createdAt: now,
      updatedAt: now,
    })
  },
})

export const updateContent = mutation({
  args: {
    id: v.id("papers"),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      content: args.content,
      updatedAt: Date.now(),
    })
  },
})

export const uploadPaper = action({
  args: {
    paperId: v.id("papers"),
    file: v.string(),
  },
  handler: async (ctx, args) => {
    const paper = await ctx.runQuery(api.papers.get, { id: args.paperId })
    if (!paper) throw new Error("Paper not found")

    const formData = new FormData()
    const blob = new Blob([args.file], { type: "application/pdf" })
    formData.append("file", blob, `${paper.title}.pdf`)

    const response = await fetch(`${API_URL}/api/papers/upload`, {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      await ctx.runMutation(api.papers.updateContent, {
        id: args.paperId,
        content: "",
      })
      throw new Error(`Upload failed: ${response.statusText}`)
    }

    const result = await response.json()
    await ctx.runMutation(api.papers.updateContent, {
      id: args.paperId,
      content: JSON.stringify(result),
    })
  },
})
