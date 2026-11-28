/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

// Astro's Vite config, so tests can render .astro components through the container API.
export default getViteConfig(
	{
		// One worker, for machines with little RAM. 20 s a test, as in plugin/: CI runners have run 7x slower than a
		// development machine.
		test: { maxWorkers: 1, testTimeout: 20_000 },
	},
	// No dev toolbar, so no data-astro-source-* annotations: tests see the HTML a built site sends.
	{ devToolbar: { enabled: false } },
);
