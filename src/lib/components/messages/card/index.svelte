<script lang="ts">
	import UserMessage from '$lib/components/messages/card/user.svelte';
	import AssistantMessage from '$lib/components/messages/card/assistant.svelte';

	let { id, content, role, fragment, createdat, isactivefragment, onfragmentclick, type } =
		$props();
</script>

{#if role === 'assistant'}
	<AssistantMessage {id} {fragment} {createdat} {isactivefragment} {onfragmentclick} {type}>
		<span>
			{content}
		</span>
	</AssistantMessage>
{:else}
	<UserMessage {content} {id} />
{/if}
