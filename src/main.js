//  <!-- 引入vant提供的移动端模拟器 模拟移动端触摸事件（如滑动、长按），可引入 Vant 提供的 touch-emulator 工具 解决在pc端测试移动端效果） -->
import '@vant/touch-emulator'

import './styles/index.less'

// 2. 引入vant
import Vant from 'vant'
import 'vant/lib/index.css'

// 引入vue3-vant4-dict样式
import 'vue3-vant4-dict/style.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(Vant)

app.use(createPinia())
app.use(router)

import { commonApi } from '@/api'
import vue3Vant4Dict from 'vue3-vant4-dict'
import dictConfig from '@/dict-config.js'

const res = await commonApi.getGlobalConfigApi()
const resultConfig = { ...dictConfig, version: res.version }
app.use(vue3Vant4Dict, resultConfig)

// 按需引入
// import registerDictComponents from '@/plugins/vue3-vant4-dict'
// registerDictComponents(app)

app.mount('#app')
