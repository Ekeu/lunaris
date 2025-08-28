<script lang="ts">
	import logo from '$lib/assets/logo.png';
	import ProjectSubmit from '$lib/components/project-submit/index.svelte';
	import ApiKeyModal from '$lib/components/api-key-modal/index.svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { PROJECT_TEMPLATES } from '$lib/constants/index';
	import { useConvexClient } from 'convex-svelte';
	import { api } from '../convex/_generated/api.js';
	import { goto } from '$app/navigation';
	import { LoaderCircle } from '@lucide/svelte';
	import { hasApiKey } from '$lib/stores/settings';

	const client = useConvexClient();

	let error = $state(null);
	let userInput = $state('');
	let creating = $state(false);
	let showKeyModal = $state(false);

	const handleProjectSubmit = async (value: string) => {
		try {
			if (!$hasApiKey) {
				showKeyModal = true;
				return;
			}
			creating = true;
			error = null;
			const id = await client.mutation(api.services.messages.createProject, {
				content: value,
				type: 'result'
			});
			await goto(`/projects/${id}`);
		} catch (error) {
			error = error;
		} finally {
			creating = false;
		}
	};
</script>

<div class="flex flex-col max-w-5xl mx-auto w-full">
	<div class="space-y-6 py-[16vh] 2xl:py-48">
		<div class="flex flex-col items-center">
			<img alt="Lunaris" src={logo} width="50" height="50" />
		</div>
		<h1 class="text-2xl md:text-5xl font-bold text-center font-serif text-app-navy tracking-tight">
			Build something with Lunaris
		</h1>
		<p class="text-lg md:text-xl text-muted-foreground text-center font-sans">
			Create apps and websites by chatting with AI
		</p>
		<div class="max-w-3xl mx-auto w-full space-y-6">
			<ProjectSubmit disabled={creating} bind:value={userInput} onsubmit={handleProjectSubmit} />
			<ApiKeyModal bind:open={showKeyModal} />
			<div class="flex-wrap justify-center gap-2 hidden md:flex max-w-3xl">
				{#each PROJECT_TEMPLATES as { id, Icon, title, prompt }}
					<Button
						{id}
						size="sm"
						disabled={creating}
						variant="outline"
						class="bg-white"
						onclick={() => handleProjectSubmit(prompt)}
					>
						{#if creating}
							<LoaderCircle class="size-4 mr-2 animate-spin" />
						{:else}
							<Icon class="size-4 mr-2" />
						{/if}
						<span>{title}</span>
					</Button>
				{/each}
			</div>
		</div>
	</div>
</div>
