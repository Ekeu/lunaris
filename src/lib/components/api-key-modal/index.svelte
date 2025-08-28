<script lang="ts">
	import { Input } from '$lib/components/ui/input/index.js';
	import { Label } from '$lib/components/ui/label/index.js';
	import { Button } from '$lib/components/ui/button/index.js';
	import {
		Content,
		Description,
		Footer,
		Header,
		Root,
		Title
	} from '$lib/components/ui/dialog/index.js';
	import { settings, setApiKey } from '$lib/stores/settings';

	let { open = $bindable(false) } = $props();
	let key = $state($settings.openAIApiKey);

	function saveApiKey() {
		setApiKey(key.trim());
		open = false;
		key = '';
	}
</script>

<Root bind:open>
	<Content class="max-w-md">
		<Header>
			<Title>Provide your OpenAI API key</Title>
			<Description>You need to provide your OpenAI API key to use Lunaris.</Description>
		</Header>
		<div class="space-y-4">
			<div class="space-y-2 mt-2">
				<Label for="api">API Key</Label>
				<Input id="api" type="text" bind:value={key} placeholder="sk-..." />
			</div>
			<Footer>
				<Button onclick={saveApiKey} disabled={!key.trim()} type="button">Save</Button>
			</Footer>
		</div>
	</Content>
</Root>
