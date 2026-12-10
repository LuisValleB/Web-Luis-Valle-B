import { defineConfig } from "vite";
import { resolve } from "path";

const root = import.meta.dirname;

export default defineConfig({
	build: {
		rollupOptions: {
			input: {
				main: resolve(root, "index.html"),
				"k42-canarias-2026": resolve(root, "k42-canarias-2026/index.html"),
				"k42-2026": resolve(root, "k42-2026/index.html"),
				"frontera-trail-2026": resolve(root, "frontera-trail-2026/index.html"),
				"cascada-trail-2026": resolve(root, "cascada-trail-2026/index.html"),
				"transalpine-run-2026": resolve(root, "transalpine-run-2026/index.html"),
				"torrencial-valdivia-2026": resolve(root, "torrencial-valdivia-2026/index.html"),
				"parquemet-2026": resolve(root, "parquemet-2026/index.html"),
				"k42-2025": resolve(root, "k42-2025/index.html"),
				"hijo-ilustre": resolve(root, "hijo-ilustre/index.html"),
			},
		},
	},
});
