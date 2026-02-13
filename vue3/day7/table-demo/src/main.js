import {createApp} from 'vue'
import App from './App.vue'

import './assets/css/bootstrap.css'
import './index.css'

import axios from 'axios'

const app = createApp(App)

//请求的基准路径
axios.defaults.baseURL = 'http://localhost:8080'


app.directive('focus', {
    mounted(el) {
        el.focus()
    },
    updated(el) {
        el.focus()
    },
})

app.mount('#app')
