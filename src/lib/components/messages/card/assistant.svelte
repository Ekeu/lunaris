<script lang="ts">
	import { DateTime } from 'luxon';
	import logo from '$lib/assets/logo.png';
	import { cn } from '$lib/utils';
	import FragmentCard from '$lib/components/messages/card/fragment.svelte';

	let {
		id = '',
		type = '',
		children,
		fragment = null,
		createdat = null,
		onfragmentclick = () => {},
		isactivefragment = false,
		isgenerating = false
	} = $props();
</script>

<div {id} class={cn('flex flex-col group px-2 pb-4', type === 'error' && 'text-app-red')}>
	<div class="flex items-center gap-2 pl-2 mb-2">
		<img alt="Lunaris" src={logo} width="15" height="15" class="shrink-0" />
		<span class="text-sm font-medium">Lunaris </span>
		{#if !isgenerating && createdat}
			<span
				class="text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
			>
				{DateTime.fromMillis(createdat).toLocaleString(DateTime.TIME_24_SIMPLE)}
			</span>
		{/if}
	</div>
	<div class="pl-4 flex flex-col gap-y-2 text-sm">
		{@render children?.()}
		{#if fragment && type === 'result' && !isgenerating}
			<FragmentCard {fragment} {isactivefragment} {onfragmentclick} />
		{/if}
	</div>
</div>
