import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import path from 'path'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// import AutoImport from 'unplugin-auto-import/vite'
// import Components from 'unplugin-vue-components/vite'
// import { VantResolver } from '@vant/auto-import-resolver'
// import { dictResolver } from 'vue3-vant4-dict'

// https://vite.dev/config/
export default defineConfig({
  base: '/vue3-vant4-dict-demo',
  plugins: [
    vue(),
    vueDevTools(),
    // AutoImport({
    //   resolvers: [VantResolver()],
    // }),
    // Components({
    //   resolvers: [
    //     dictResolver({ componentsPreFix: 'Dict', from: 'vue3-vant4-dict' }),
    //     VantResolver(),
    //   ],
    // }),
  ],
  css: {
    preprocessorOptions: {
      less: {
        // 全局注入 Less 变量（无需在组件中手动导入）
        additionalData: `@import "${path.resolve(__dirname, 'src/styles/variables.less')}";`,
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3003,
    open: true,
  },
})
