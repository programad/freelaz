import { bindings, defineConfig } from "cf/config";

export default defineConfig((ctx) => {
	switch (ctx.mode) {
		case "release": {
			return {
				worker: {
					name: "freelaz-api",
					compatibilityDate: "2024-12-01",
					compatibilityFlags: [
						"nodejs_compat",
					],
					entrypoint: "src/index.ts",
				},
			};
		}
		case "staging": {
			return {
				worker: {
					name: "freelaz-api-staging",
					compatibilityDate: "2024-12-01",
					compatibilityFlags: [
						"nodejs_compat",
					],
					entrypoint: "src/index.ts",
				},
			};
		}
		default: {
			return {
				worker: {
					name: "freelaz-api",
					compatibilityDate: "2024-12-01",
					compatibilityFlags: [
						"nodejs_compat",
					],
					entrypoint: "src/index.ts",
					env: {
						ENVIRONMENT: bindings.text("development"),
						// The legacy preview and base KV IDs are identical. Local Vite uses simulated KV.
						LOCATION_CACHE: bindings.kv({
							id: "296d1166a9a343978919ff9a44efafa7",
						}),
					},
					},
			};
		}
	}
});
