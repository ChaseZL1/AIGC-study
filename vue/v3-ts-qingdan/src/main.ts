import { createApp } from 'vue'
import './assets/main.css'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import './assets/rem/index.ts'

const app = createApp(App)
app
    .use(createPinia())
    .use(router)
    .mount('#app')