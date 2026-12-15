import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react(), { name: 'test-pwa', resolveId(id) { if (id === 'virtual:pwa-register/react') return id }, load(id) { if (id === 'virtual:pwa-register/react') return 'export const useRegisterSW = () => ({ needRefresh: [false, () => {}], updateServiceWorker: () => {} })' } }],
  test: { environment: 'jsdom', restoreMocks: true },
})
