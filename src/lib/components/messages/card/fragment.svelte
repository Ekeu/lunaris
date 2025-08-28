<script lang="ts">
	import { cn } from '$lib/utils';
	import { ChevronRight, GitMerge } from '@lucide/svelte';

	let { fragment, isactivefragment, onfragmentclick } = $props();
</script>

<button
	class={cn(
		'flex w-fit items-start text-start gap-2 rounded-md bg-muted p-2 hover:bg-secondary transition-colors',
		isactivefragment && 'bg-app-navy text-app-yellow border-app-navy hover:bg-app-navy'
	)}
	onclick={() => onfragmentclick(fragment)}
	aria-label={`Fragment ${fragment.id}`}
>
	<GitMerge class="size-4 mt-1" />
	<div class="flex flex-col flex-1">
		<span class="text-sm font-medium line-clamp-1"> Version Id: {fragment._id} </span>
		<div class="flex items-center gap-x-2">
			<span class="text-sm">Preview</span>
			<ChevronRight class="size-4" />
		</div>
	</div>
</button>
