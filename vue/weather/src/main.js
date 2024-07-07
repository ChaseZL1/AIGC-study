import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import '@/assets/reset.css'
import 'vant/lib/index.css';
import { Area } from 'vant';
import { ActionSheet } from 'vant';


const app = createApp(App)

app.use(Area);
app.use(router)
app.use(ActionSheet);

app.mount('#app')


