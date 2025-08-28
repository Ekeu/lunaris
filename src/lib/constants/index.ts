import {
	Clapperboard,
	FolderClosed,
	Gauge,
	House,
	Music,
	ShoppingBag,
	SquareDashedKanban,
	Youtube
} from '@lucide/svelte';

export const PROJECT_TEMPLATES = [
	{
		id: 'netflix',
		Icon: Clapperboard,
		title: 'Build a Netflix Clone',
		prompt:
			'Build a Netflix-style homepage with a hero banner (use a nice, dark-mode compatible gradient here), movie sections, responsive cards, and a modal for viewing details using mock data, and local state. Use dark mode.'
	},
	{
		id: 'dashboard',
		Icon: Gauge,
		title: 'Build an admin dashboard',
		prompt:
			'Create an admin dashboard with a sidebar, stat cards, a chart placeholder, and a basic table with filter and pagination using local state. Use clear visual grouping, and balance in your design for a modern, professional look.'
	},
	{
		id: 'kanban',
		Icon: SquareDashedKanban,
		title: 'Build a kanban board',
		prompt:
			'Build a kanban board with drag-and-drop using svelte-dnd-action and support for adding and removing tasks with local state. Use consistent spacing, column width, and hover effects for a polished UI.'
	},
	{
		id: 'file-manager',
		Icon: FolderClosed,
		title: 'Build a file manager',
		prompt:
			'Build a file manager with folder list, file grid, and options to rename or delete items using mock data, and local state. Focus on spacing, clear icons, and visual distinction'
	},
	{
		id: 'youtube',
		Icon: Youtube,
		title: 'Build a Youtube clone',
		prompt:
			'Build a YouTube-style homepage with mock video thumbnails, a category sidebar, and a modal preview with title and description using local state. Ensure clean alignment and a well-organized grid layout.'
	},
	{
		id: 'store',
		Icon: ShoppingBag,
		title: 'Build a store page',
		prompt:
			'Build a store page with category filters, a product grid, and local cart logic to add and remove items. Focus on clear typography, spacing, and button states for a great e-commerce UI.'
	},
	{
		id: 'house',
		Icon: House,
		title: 'Build an Airbnb clone',
		prompt:
			'Build an Airbnb-style listings grid with mock data, filter sidebar, and a modal with property details using local state. Use card spacing, soft shadows, and clean layout for a welcoming design.'
	},
	{
		id: 'spotify',
		Icon: Music,
		title: 'Build a Spotify clone',
		prompt:
			'Build a Spotify-style music player with a sidebar for playlists, a main area for song details, and playback controls. Use local state for managing playback and song selection. Prioritize layout balance and intuitive control placement for a smooth user experience. Use dark mode'
	}
] as const;
