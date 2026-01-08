import { Plugin, Notice } from 'obsidian';
import { StudySettings, DEFAULT_SETTINGS } from './settings';
import { StudySettingTab } from './settingsTab';
import { applyZenModeStyles, removeZenModeStyles } from './zenMode';

export default class StudyPlugin extends Plugin {
	settings: StudySettings;

	async onload() {
		await this.loadSettings();

		// Apply Zen mode styles on load if needed
		this.refreshZenStyles();

		// Command to toggle focus mode
		this.addCommand({
			id: 'toggle-focus-mode',
			name: 'Toggle Focus Mode',
			callback: () => {
				const levelClass = `focus-level-${this.settings.focusLevel}`;
				document.body.classList.toggle(levelClass);
				
				const isActive = document.body.classList.contains(levelClass);
				new Notice(`Focus Mode ${isActive ? 'ON' : 'OFF'} (Level ${this.settings.focusLevel})`);
			}
		});

		// Add settings tab
		this.addSettingTab(new StudySettingTab(this.app, this));
	}

	onunload() {
		// Clean up: remove all focus classes and custom styles
		document.body.classList.remove('focus-level-1', 'focus-level-2', 'focus-level-3');
		removeZenModeStyles();
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	refreshZenStyles() {
		// Apply dynamic Zen mode styles based on current settings
		applyZenModeStyles(this.settings);
	}
}