import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

export default defineSchema({
  users: defineTable({
    name: v.optional(v.string()),
    email: v.string(),
    emailVerificationTime: v.optional(v.number()),
    image: v.optional(v.string()),
    isAnonymous: v.optional(v.boolean()),
    phone: v.optional(v.string()),
    phoneVerificationTime: v.optional(v.number()),
    sessionId: v.optional(v.string()),
    tokenIdentifier: v.string(),
  }).index("by_token", ["tokenIdentifier"]),

  workspaces: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    createdBy: v.optional(v.id("users")),
  }),

  papers: defineTable({
    title: v.string(),
    authors: v.array(v.string()),
    year: v.optional(v.number()),
    abstract: v.optional(v.string()),
    content: v.optional(v.string()),
    status: v.union(v.literal("uploading"), v.literal("ingesting"), v.literal("ready"), v.literal("error")),
    fileUrl: v.optional(v.string()),
    workspaceId: v.id("workspaces"),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_workspace", ["workspaceId"])
    .index("by_status", ["status"]),

  notebooks: defineTable({
    title: v.string(),
    content: v.optional(v.string()),
    workspaceId: v.id("workspaces"),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_workspace", ["workspaceId"]),

  notebookPresence: defineTable({
    notebookId: v.id("notebooks"),
    userId: v.string(),
    userName: v.string(),
    color: v.string(),
    lastSeen: v.number(),
  }).index("by_notebook", ["notebookId"]),

  ingestionJobs: defineTable({
    paperId: v.id("papers"),
    status: v.union(
      v.literal("queued"),
      v.literal("processing"),
      v.literal("completed"),
      v.literal("failed")
    ),
    progress: v.number(),
    error: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_paper", ["paperId"])
    .index("by_status", ["status"]),
})
