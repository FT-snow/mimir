import { v } from "convex/values"
import { mutation, query } from "./_generated/server"

export const list = query({
  args: { workspaceId: v.id("workspaces") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("notebooks")
      .withIndex("by_workspace", (q) => q.eq("workspaceId", args.workspaceId))
      .order("desc")
      .collect()
  },
})

export const get = query({
  args: { id: v.id("notebooks") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id)
  },
})

export const create = mutation({
  args: {
    title: v.string(),
    content: v.optional(v.string()),
    workspaceId: v.id("workspaces"),
  },
  handler: async (ctx, args) => {
    const now = Date.now()
    return await ctx.db.insert("notebooks", {
      title: args.title,
      content: args.content ?? "",
      workspaceId: args.workspaceId,
      createdAt: now,
      updatedAt: now,
    })
  },
})

export const updateContent = mutation({
  args: {
    id: v.id("notebooks"),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      content: args.content,
      updatedAt: Date.now(),
    })
  },
})

export const updateTitle = mutation({
  args: {
    id: v.id("notebooks"),
    title: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      title: args.title,
      updatedAt: Date.now(),
    })
  },
})

export const remove = mutation({
  args: { id: v.id("notebooks") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id)
  },
})
