import { v } from "convex/values"
import { mutation, query } from "./_generated/server"

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("workspaces").collect()
  },
})

export const getOrCreate = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("workspaces").first()
    if (existing) return existing._id
    return await ctx.db.insert("workspaces", {
      name: "Default Workspace",
      description: "Default workspace for the research mesh engine",
    })
  },
})
