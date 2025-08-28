export interface ITaskParse {
	summary: string;
	files: Record<string, string>;
}

const extractBetweenTags = (text: string, tag: string): string => {
	const regex = RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'i');
	const match = text.match(regex);
	return match ? match[1].trim() : '';
};

const parseJsonObject = (text: string, tag: string): Record<string, string> => {
	try {
		const files = JSON.parse(text);
		return files;
	} catch (e) {
		console.error(e);
		throw new Error(`Invalid JSON in <${tag}>`);
	}
};

export const parseTaskResponse = (text: string): ITaskParse => {
	const summary = extractBetweenTags(text, 'task_summary').trim();
	const code = extractBetweenTags(text, 'task_code').trim();

	if (!summary) throw new Error('Missing <task_summary>');
	if (!code) throw new Error('Missing <task_code>');

	const files = parseJsonObject(code, 'task_code');
	return { summary, files };
};
