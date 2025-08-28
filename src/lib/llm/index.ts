import { createOpenAI } from '@ai-sdk/openai';
import { generateText } from 'ai';

export async function generateLLM(opts: {
	apiKey: string;
	model: string;
	system: string;
	prompt: string;
	temperature?: number;
}) {
	if (!opts.apiKey) throw new Error('Missing API key');
	const openai = createOpenAI({ apiKey: opts.apiKey });
	const res = await generateText({
		model: openai(opts.model),
		system: opts.system,
		prompt: opts.prompt,
		temperature: opts.temperature ?? 0.2
	});
	return res;
}
