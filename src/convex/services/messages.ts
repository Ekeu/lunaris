import { v } from 'convex/values';
import { mutation, query } from '../_generated/server';

export const createProject = mutation({
	args: {
		content: v.string(),
		type: v.union(v.literal('error'), v.literal('result'))
	},
	handler: async (ctx, { content, type }) => {
		const projectId = await ctx.db.insert('projects', {
			title: content
		});

		await ctx.db.insert('messages', {
			projectId,
			role: 'user',
			content,
			type
		});

		return projectId;
	}
});

export const createMessage = mutation({
	args: {
		content: v.string(),
		projectId: v.id('projects'),
		type: v.union(v.literal('error'), v.literal('result')),
		role: v.union(v.literal('user'), v.literal('assistant')),
		files: v.optional(v.any()) // JSON for assistant files
	},
	handler: async (ctx, { content, projectId, type, role, files }) => {
		const messageId = await ctx.db.insert('messages', {
			role,
			type,
			content,
			projectId
		});

		if (role === 'assistant' && files) {
			await ctx.db.insert('fragments', {
				messageId,
				files
			});
		}

		return messageId;
	}
});

export const get = query({
	args: {
		projectId: v.id('projects')
	},
	handler: async (ctx, { projectId }) => {
		const project = await ctx.db.get(projectId);
		if (!project) return null;

		const messages = await ctx.db
			.query('messages')
			.withIndex('byProjectId', (q) => q.eq('projectId', projectId))
			.order('asc')
			.collect();

		return await Promise.all(
			messages.map(async (message) => {
				if (message.role !== 'assistant') return { ...message, fragment: null };
				const fragment = await ctx.db
					.query('fragments')
					.withIndex('byMessageId', (q) => q.eq('messageId', message._id))
					.first();
				return { ...message, fragment };
			})
		);
	}
});
