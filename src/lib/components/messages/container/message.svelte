<script lang="ts">
	import { useConvexClient, useQuery } from 'convex-svelte';
	import { api } from '../../../../convex/_generated/api';
	import MessageCard from '$lib/components/messages/card/index.svelte';
	import ProjectSubmit from '$lib/components/project-submit/index.svelte';
	import { settings } from '$lib/stores/settings';
	import { generateLLM } from '$lib/llm';
	import { SYSTEM } from '$lib/constants/system';
	import { FileJson2, Layers, ScanText } from '@lucide/svelte';
	import AssistantMessage from '../card/assistant.svelte';
	import { parseTaskResponse } from '$lib/llm/parse';
	import { getMessagePrompt } from '$lib/llm/prompt';
	import type { Doc, Id } from '@convex/_generated/dataModel';

	interface Props {
		projectId: Id<'projects'>;
		isgenerating: boolean;
		setactivefragment: (fragment: Doc<'fragments'>) => void;
		setisgenerating: (value: boolean) => void;
		activefragment: Doc<'fragments'> | null;
	}

	const client = useConvexClient();

	let { projectId, setactivefragment, activefragment, isgenerating, setisgenerating }: Props =
		$props();
	let intervalId: number | undefined;
	const query = useQuery(api.services.messages.get, { projectId });

	const steps = [
		{
			Icon: ScanText,
			value: 'Analyzing prompt'
		},
		{
			Icon: Layers,
			value: 'Planning files'
		},
		{
			Icon: FileJson2,
			value: 'Generating code'
		}
	];
	let step = $state(steps[0]);

	let userInput = $state('');
	let bootstrapped = $state(false);

	const handleSubmit = async (prompt: string) => {
		userInput = '';
		const lastAssistantMessage = query.data?.findLast(
			(m) => m.role === 'assistant' && !!m.fragment
		);
		const files = lastAssistantMessage?.fragment?.files ?? {};
		await client.mutation(api.services.messages.createMessage, {
			content: prompt,
			type: 'result',
			role: 'user',
			projectId
		});
		await handleGenerate(getMessagePrompt(prompt, files));
	};

	const handleGenerate = async (prompt: string) => {
		if (isgenerating) return;
		setisgenerating(true);

		try {
			const s = $state.snapshot($settings) ?? $settings;
			const res = await generateLLM({
				apiKey: s.openAIApiKey,
				model: s.model,
				system: SYSTEM,
				prompt
			});

			const { summary, files } = parseTaskResponse(res.text);

			await client.mutation(api.services.messages.createMessage, {
				content: summary,
				type: 'result',
				role: 'assistant',
				projectId,
				files
			});
		} catch (e) {
			await client.mutation(api.services.messages.createMessage, {
				content: e instanceof Error ? e.message : 'AI Response failed!',
				type: 'error',
				role: 'assistant',
				projectId
			});
		} finally {
			setisgenerating(false);
		}
	};

	$effect(() => {
		if (bootstrapped || !query || query.isLoading) return;
		const messages = query.data;

		if (messages && messages.length === 1 && messages[0].role === 'user') {
			bootstrapped = true;
			handleGenerate(messages[0].content);
		} else {
			bootstrapped = true;
		}
	});

	$effect(() => {
		if (!isgenerating) {
			if (intervalId) clearInterval(intervalId);
			return;
		}
		intervalId = setInterval(() => {
			const index = steps.findIndex((s) => s.value === step.value);
			step = steps[(index + 1) % steps.length];
		}, 1200);

		return () => {
			if (intervalId) clearInterval(intervalId);
		};
	});

	$effect(() => {
		if (query.data) {
			const lastAssistantMessage = query.data.findLast(
				(m) => m.role === 'assistant' && !!m.fragment
			);
			if (lastAssistantMessage && lastAssistantMessage.fragment) {
				setactivefragment(lastAssistantMessage.fragment);
			}
		}
	});
</script>

<div class="flex flex-col flex-1 min-h-0">
	<div class="flex-1 min-h-0 overflow-y-auto">
		<div class="pt-2 pr-1">
			{#if query.data}
				{#each query.data as message}
					<MessageCard
						id={message._id}
						role={message.role}
						type={message.type}
						content={message.content}
						fragment={message.fragment}
						createdat={message._creationTime}
						onfragmentclick={setactivefragment}
						isactivefragment={activefragment?._id === message.fragment?._id}
					/>
				{/each}
			{/if}
			{#if isgenerating}
				<AssistantMessage id={'generating'} {isgenerating}>
					<div class="flex items-center gap-x-2 text-muted-foreground">
						<step.Icon class="size-3" />
						<span>{step.value}</span>
					</div>
				</AssistantMessage>
			{/if}
		</div>
	</div>
	<div class="relative p-3 pt-1">
		<div
			class="absolute -top-6 left-0 right-0 h-6 bg-gradient-to-b from-transparent to-background pointer-events-none"
		></div>
		<ProjectSubmit bind:value={userInput} onsubmit={handleSubmit} />
	</div>
</div>
