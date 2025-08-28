<script lang="ts">
	import type { Doc } from '@convex/_generated/dataModel';
	import sdk, { type VM } from '@stackblitz/sdk';

	let {
		files = null,
		versionid = null,
		isembedding,
		setisembedding,
		openfile = 'src/routes/+page.svelte'
	}: {
		files?: Doc<'fragments'>['files'] | null;
		versionid?: string | null;
		openfile?: string;
		autorun?: boolean;
		isembedding: boolean;
		setisembedding: (value: boolean) => void;
	} = $props();

	let embeddedversion: string | null = $state(null);
	let failedversion: string | null = $state(null);

	const embed = async () => {
		if (!files || isembedding) return;
		if (versionid && (embeddedversion === versionid || failedversion === versionid)) return;

		setisembedding(true);

		try {
			const _files = { ...files };
			delete _files['package-lock.json'];

			const _package = _files['package.json'] ? JSON.parse(_files['package.json']) : {};
			_package.dependencies = {
				...(_package.dependencies || {}),
				...(_package.devDependencies || {})
			};

			delete _package.devDependencies;

			_files['package.json'] = JSON.stringify(_package, null, 2);

			await sdk.embedProject(
				'stack-blitz-container',
				{
					title: 'Lunaris Project',
					description: 'Project Preview',
					template: 'node',
					files: _files
				},
				{
					openFile: openfile
				}
			);
			embeddedversion = versionid;
			failedversion = null;
		} catch (error) {
			console.error('Error embedding project:', error instanceof Error ? error.message : error);
			failedversion = versionid ?? null;
		} finally {
			setisembedding(false);
		}
	};

	$effect(() => {
		files;
		versionid;
		embed();
	});
</script>

<div id="stack-blitz-container" class="size-full overflow-hidden"></div>
