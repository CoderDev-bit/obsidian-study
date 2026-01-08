export interface StudySettings {
	focusLevel: string;
	// Zen mode customization
	zenEmphasisStyle: 'highlight' | 'text-only' | 'underline' | 'glow';
	zenHighlightColor: string; // hex color
	zenEmphasisScope: 'line' | 'block' | 'block-with-header';
	zenDimIntensity: number; // 0-1, how much to dim inactive text
	zenTransitionSpeed: number; // milliseconds
}

export const DEFAULT_SETTINGS: StudySettings = {
	focusLevel: '2',
	zenEmphasisStyle: 'highlight',
	zenHighlightColor: '#ffff64', // yellow
	zenEmphasisScope: 'line',
	zenDimIntensity: 0.3,
	zenTransitionSpeed: 200
};
