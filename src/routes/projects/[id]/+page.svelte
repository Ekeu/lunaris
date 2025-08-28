<script lang="ts">
	import { page } from '$app/state';
	import type { Doc, Id } from '@convex/_generated/dataModel';
	import { Handle, Pane, PaneGroup } from '$lib/components/ui/resizable/index';
	import MessagesContainer from '$lib/components/messages/container/message.svelte';
	import FragmentContainer from '$lib/components/fragment/container/index.svelte';
	import { Pickaxe } from '@lucide/svelte';

	const projectId = page.params.id as Id<'projects'>;

	let activefragment = $state<Doc<'fragments'> | null>(null);

	let isgenerating = $state(false);
	let isembedding = $state(false);

	const setactivefragment = (fragment: Doc<'fragments'>) => {
		activefragment = fragment;
	};

	const setisgenerating = (value: boolean) => {
		isgenerating = value;
	};

	const setisembedding = (value: boolean) => {
		isembedding = value;
	};
</script>

<div class="h-screen">
	<PaneGroup direction="horizontal">
		<Pane defaultSize={30} class="flex flex-col min-h-0">
			<MessagesContainer
				{projectId}
				{setactivefragment}
				{activefragment}
				{setisgenerating}
				{isgenerating}
			/>
		</Pane>
		<Handle disabled class="!cursor-default" />
		<Pane class="relative">
			{#if isembedding || isgenerating}
				<div
					class="flex flex-col gap-4 size-full items-center justify-center text-muted-foreground absolute inset-0 z-10 bg-accent"
				>
					<Pickaxe class="animate-swing size-10" />
					<p class="text-md font-medium font-mono tracking-tight">
						We are generating your project
						<span class="after:animate-dot ml-0.5 after:content-['...']"></span>
					</p>
				</div>
			{/if}

			<FragmentContainer
				files={activefragment?.files}
				versionid={activefragment?._id}
				{setisembedding}
				{isembedding}
			/>
		</Pane>
	</PaneGroup>
</div>
