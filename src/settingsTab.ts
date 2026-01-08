import { App, PluginSettingTab, Setting } from 'obsidian';
import StudyPlugin from './main';

export class StudySettingTab extends PluginSettingTab {
	plugin: StudyPlugin;

	constructor(app: App, plugin: StudyPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		containerEl.createEl('h2', { text: 'Obsidian Study Settings' });

		// Focus Level Setting
		new Setting(containerEl)
			.setName('Focus intensity')
			.setDesc('Level 1: Hide sidebars | Level 2: Hide all UI | Level 3: Zen mode with text dimming')
			.addDropdown(dropdown => dropdown
				.addOption('1', 'Level 1: Basic')
				.addOption('2', 'Level 2: Deep')
				.addOption('3', 'Level 3: Zen')
				.setValue(this.plugin.settings.focusLevel)
				.onChange(async (value) => {
					this.plugin.settings.focusLevel = value;
					await this.plugin.saveSettings();
				}));

		// Zen Mode Settings Header
		containerEl.createEl('h3', { text: 'Zen Mode Customization' });
		containerEl.createEl('p', { 
			text: 'These settings only apply when Level 3: Zen mode is active.',
			cls: 'setting-item-description'
		});

		// Emphasis Style
		new Setting(containerEl)
			.setName('Emphasis style')
			.setDesc('How to emphasize the active line')
			.addDropdown(dropdown => dropdown
				.addOption('highlight', 'Highlight (background)')
				.addOption('text-only', 'Text brightness only')
				.addOption('underline', 'Underline')
				.addOption('glow', 'Text glow effect')
				.setValue(this.plugin.settings.zenEmphasisStyle)
				.onChange(async (value: any) => {
					this.plugin.settings.zenEmphasisStyle = value;
					await this.plugin.saveSettings();
					this.plugin.refreshZenStyles();
				}));

		// Highlight Color
		new Setting(containerEl)
			.setName('Emphasis color')
			.setDesc('Color for the active line emphasis')
			.addText(text => text
				.setPlaceholder('#ffff64')
				.setValue(this.plugin.settings.zenHighlightColor)
				.onChange(async (value) => {
					// Validate hex color
					if (/^#[0-9A-F]{6}$/i.test(value)) {
						this.plugin.settings.zenHighlightColor = value;
						await this.plugin.saveSettings();
						this.plugin.refreshZenStyles();
					}
				}))
			.addColorPicker(color => color
				.setValue(this.plugin.settings.zenHighlightColor)
				.onChange(async (value) => {
					this.plugin.settings.zenHighlightColor = value;
					await this.plugin.saveSettings();
					this.plugin.refreshZenStyles();
				}));

		// Emphasis Scope
		new Setting(containerEl)
			.setName('Emphasis scope')
			.setDesc('What to emphasize around your cursor')
			.addDropdown(dropdown => dropdown
				.addOption('line', 'Current line only')
				.addOption('block', 'Current line + indented children')
				.addOption('block-with-header', 'Parent + current line + indented children')
				.setValue(this.plugin.settings.zenEmphasisScope)
				.onChange(async (value: any) => {
					this.plugin.settings.zenEmphasisScope = value;
					await this.plugin.saveSettings();
					this.plugin.refreshZenStyles();
				}));

		// Dim Intensity
		new Setting(containerEl)
			.setName('Dim intensity')
			.setDesc('How much to dim inactive text (0 = invisible, 1 = full brightness)')
			.addSlider(slider => slider
				.setLimits(0.1, 0.9, 0.05)
				.setValue(this.plugin.settings.zenDimIntensity)
				.setDynamicTooltip()
				.onChange(async (value) => {
					this.plugin.settings.zenDimIntensity = value;
					await this.plugin.saveSettings();
					this.plugin.refreshZenStyles();
				}));

		// Transition Speed
		new Setting(containerEl)
			.setName('Transition speed')
			.setDesc('Animation speed in milliseconds')
			.addSlider(slider => slider
				.setLimits(0, 1000, 50)
				.setValue(this.plugin.settings.zenTransitionSpeed)
				.setDynamicTooltip()
				.onChange(async (value) => {
					this.plugin.settings.zenTransitionSpeed = value;
					await this.plugin.saveSettings();
					this.plugin.refreshZenStyles();
				}));
	}
}
