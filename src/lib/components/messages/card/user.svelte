<script lang="ts">
	import { Root, Content } from '$lib/components/ui/card/index.js';

	let { id, content } = $props();
</script>

<div {id} class="flex justify-end pb-4 pr-2 pl-10">
	<Root class="bg-muted p-2 shadow-none rounded-md border-none max-w-[80%] break-words">
		<Content class="p-0 text-sm">
			{content}
		</Content>
	</Root>
</div>
