import { defineConfig, type UserConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import * as path from 'path';

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		nodePolyfills({
			globals: {
				process: true,
				Buffer: true
			}
		})
	],
	test: {
		environment: 'jsdom',
		globals: true,
		setupFiles: './tests/setup.ts'
	},
	resolve: {
		alias: {
			'@components': path.resolve(__dirname, 'src/components'),
			'@hooks': path.resolve(__dirname, 'src/hooks'),
			'@type': path.resolve(__dirname, 'src/types'),
			'@context': path.resolve(__dirname, 'src/context'),
			'@utils': path.resolve(__dirname, 'src/utils'),
			'@pages': path.resolve(__dirname, 'src/pages')
		}
	}
} as UserConfig);
