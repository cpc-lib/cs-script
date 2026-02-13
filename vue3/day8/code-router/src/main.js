import { createApp } from 'vue'
import App from './App.vue'
// 导入 bootstrap 样式表
import './assets/css/bootstrap.css'
// 导入全局自定义样式表
import './index.css'

//路由配置
import router from './router'

import axios from 'axios'

axios.defaults.baseURL = 'http://localhost:8080'

// 创建 app 实例
const app = createApp(App)
//使用路由
app.use(router)

// app.config.globalProperties.$http = axios

// 挂载 app 实例
app.mount('#app')
