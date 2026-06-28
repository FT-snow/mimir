import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const updatePresence = mutation({
  args: {
    notebookId: v.id("notebooks"),
    userId: v.string(),
    userName: v.string(),
    color: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("notebookPresence")
      .withIndex("by_notebook", (q) => q.eq("notebookId", args.notebookId))
      .filter((q) => q.eq(q.field("userId"), args.userId))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, {
        userName: args.userName,
        color: args.color,
        lastSeen: Date.now(),
      });
    } else {
      await ctx.db.insert("notebookPresence", {
        notebookId: args.notebookId,
        userId: args.userId,
        userName: args.userName,
        color: args.color,
        lastSeen: Date.now(),
      });
    }
  },
});

export const getPresence = query({
  args: { notebookId: v.id("notebooks") },
  handler: async (ctx, args) => {
    const presences = await ctx.db
      .query("notebookPresence")
      .withIndex("by_notebook", (q) => q.eq("notebookId", args.notebookId))
      .collect();

    const now = Date.now();
    // Only return users seen within the last 30 seconds
    return presences
      .filter((p) => now - p.lastSeen < 30000)
      .map((p) => ({
        userId: p.userId,
        userName: p.userName,
        color: p.color,
      }));
  },
});

export const clearPresence = mutation({
  args: {
    notebookId: v.id("notebooks"),
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("notebookPresence")
      .withIndex("by_notebook", (q) => q.eq("notebookId", args.notebookId))
      .filter((q) => q.eq(q.field("userId"), args.userId))
      .first();

    if (existing) {
      await ctx.db.delete(existing._id);
    }
  },
});
