/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
	readonly PUBLIC_API_BASE_URL?: string;
	readonly PUBLIC_CF_WEB_ANALYTICS_TOKEN?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}

interface Window {
	trackEvent?: (eventName: string, eventData?: Record<string, unknown>) => void;
	zaraz?: { track: (name: string, data?: Record<string, unknown>) => void };
	gtag?: (...args: unknown[]) => void;
	posthog?: { capture: (name: string, data?: Record<string, unknown>) => void };
}
