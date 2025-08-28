import { derived, writable } from 'svelte/store';

interface ISettings {
	openAIApiKey: string;
	model: string;
}

const SETTINGS_KEY = 'lunaris.settings';

const defaultSettings: ISettings = {
	openAIApiKey: '',
	model: 'gpt-4.1'
};

const loadSettings = (): ISettings => {
	try {
		return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '') || defaultSettings;
	} catch (e) {
		console.error('Error loading settings:', e);
		return defaultSettings;
	}
};

const _settings = writable<ISettings>(
	typeof window !== 'undefined' ? loadSettings() : defaultSettings
);

if (typeof window !== 'undefined') {
	_settings.subscribe((value) => {
		try {
			localStorage.setItem(SETTINGS_KEY, JSON.stringify(value));
		} catch (e) {
			console.error('Error saving settings:', e);
		}
	});

	window.addEventListener('storage', (event) => {
		if (event.key === SETTINGS_KEY) {
			_settings.set(loadSettings());
		}
	});
}

export const settings = _settings;
export const hasApiKey = derived(_settings, ($settings) => !!$settings.openAIApiKey);
export const setApiKey = (key: string) => {
	_settings.update((settings) => ({ ...settings, openAIApiKey: key }));
};
