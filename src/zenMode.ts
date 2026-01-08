import { StudySettings } from './settings';

export function applyZenModeStyles(settings: StudySettings): void {
	// Remove any existing style element
	let styleEl = document.getElementById('obsidian-study-zen-styles');
	if (!styleEl) {
		styleEl = document.createElement('style');
		styleEl.id = 'obsidian-study-zen-styles';
		document.head.appendChild(styleEl);
	}

	// Generate CSS based on settings
	const css = generateZenCSS(settings);
	styleEl.textContent = css;
}

function generateZenCSS(settings: StudySettings): string {
	const { zenEmphasisStyle, zenHighlightColor, zenEmphasisScope, zenDimIntensity, zenTransitionSpeed } = settings;
	
	// Convert hex to rgba for transparency
	const hexToRgba = (hex: string, alpha: number) => {
		const r = parseInt(hex.slice(1, 3), 16);
		const g = parseInt(hex.slice(3, 5), 16);
		const b = parseInt(hex.slice(5, 7), 16);
		return `rgba(${r}, ${g}, ${b}, ${alpha})`;
	};

	let emphasisCSS = '';
	
	// Base dimming
	let baseSelector = '.cm-line';
	if (zenEmphasisScope === 'block') {
		baseSelector = '.cm-line'; // Will target indented blocks via content
	} else if (zenEmphasisScope === 'block-with-header') {
		baseSelector = '.cm-line';
	}

	// Style the emphasis
	switch (zenEmphasisStyle) {
		case 'highlight':
			emphasisCSS = `
				opacity: 1 !important;
				background-color: ${hexToRgba(zenHighlightColor, 0.15)} !important;
				box-shadow: 0 0 10px ${hexToRgba(zenHighlightColor, 0.3)};
			`;
			break;
		case 'text-only':
			emphasisCSS = `
				opacity: 1 !important;
			`;
			break;
		case 'underline':
			emphasisCSS = `
				opacity: 1 !important;
				border-bottom: 2px solid ${hexToRgba(zenHighlightColor, 0.6)} !important;
			`;
			break;
		case 'glow':
			emphasisCSS = `
				opacity: 1 !important;
				text-shadow: 0 0 8px ${hexToRgba(zenHighlightColor, 0.8)},
				             0 0 12px ${hexToRgba(zenHighlightColor, 0.5)};
			`;
			break;
	}

	return `
		/* Dim all lines in Zen mode */
		body.focus-level-3 .markdown-source-view.mod-cm6 ${baseSelector} {
			opacity: ${zenDimIntensity};
			transition: opacity ${zenTransitionSpeed}ms ease;
		}

		/* Emphasize active line */
		body.focus-level-3 .markdown-source-view.mod-cm6 .cm-active.cm-line,
		body.focus-level-3 .markdown-source-view.mod-cm6 .cm-activeLine,
		body.focus-level-3 .markdown-source-view.mod-cm6 .cm-line.cm-activeLine {
			${emphasisCSS}
		}

		/* Gutter highlight */
		body.focus-level-3 .markdown-source-view.mod-cm6 .cm-activeLineGutter {
			background-color: ${hexToRgba(zenHighlightColor, 0.2)} !important;
		}
	`;
}

export function removeZenModeStyles(): void {
	const styleEl = document.getElementById('obsidian-study-zen-styles');
	if (styleEl) {
		styleEl.remove();
	}
}
