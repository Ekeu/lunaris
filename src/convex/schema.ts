import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

const schema = defineSchema({
	projects: defineTable({
		title: v.string()
	}),
	messages: defineTable({
		content: v.string(),
		projectId: v.id('projects'),
		role: v.union(v.literal('user'), v.literal('assistant')),
		type: v.union(v.literal('error'), v.literal('result'))
	}).index('byProjectId', ['projectId']),
	fragments: defineTable({
		messageId: v.id('messages'),
		files: v.any()
	}).index('byMessageId', ['messageId'])
});

export default schema;
