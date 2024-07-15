
import './assets/reset.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { Rate } from 'vant';
import 'vant/lib/index.css';

const app = createApp(App)

app.use(Rate);
app.use(router);

app.mount('#app')
