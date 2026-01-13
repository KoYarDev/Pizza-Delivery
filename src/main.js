import './assets/main.css'
import './assets/goods.css' // ПРОВЕРИТЬ РАБОТАЮТ ЛИ ИМПОРТЫ???
import './assets/fonts.css'
import './assets/normalize.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

app.mount('#app')
