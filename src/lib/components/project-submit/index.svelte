<script lang="ts">
	import { Textarea } from '$lib/components/ui/textarea/index.js';
	import { Button } from '$lib/components/ui/button/index.js';
	import { ArrowUp } from '@lucide/svelte';

	let { value = $bindable(), onsubmit, disabled = false } = $props();

	function handleProjectSubmit() {
		if (onsubmit) {
			onsubmit(value);
		}
	}

	function handleOnKeyDown(e: KeyboardEvent) {
		if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
			e.preventDefault();
			handleProjectSubmit();
		}
	}
</script>

<div class="relative border font-sans border-slate-300 p-4 pt-1 rounded-xl bg-white">
	<Textarea
		bind:value
		{disabled}
		placeholder="Ask Lunaris to.."
		onkeydown={handleOnKeyDown}
		class="pt-4 resize-none border-none w-full outline-none bg-transparent focus-visible:ring-0 px-0 shadow-none"
	/>
	<div class="flex gap-x-2 items-end justify-between pt-2">
		<div class="text-xs text-muted-foreground">
			<kbd
				class="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 text-xs font-medium text-muted-foreground"
			>
				<span>&#8984</span>Enter
			</kbd>
			&nbsp;to submit
		</div>
		<Button class="size-8 rounded-full border bg-app-navy" onclick={handleProjectSubmit}>
			<ArrowUp class="size-4" />
		</Button>
	</div>
</div>
