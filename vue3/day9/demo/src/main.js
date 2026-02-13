import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import router from './router'

import axios from 'axios'
//基本路径
axios.defaults.baseURL = 'http://localhost:8080'

const app = createApp(App)

//使用路由
app.use(router)
//使用ElementPlus
app.use(ElementPlus)

app.mount('#app')
