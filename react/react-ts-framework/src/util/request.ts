import axios from 'axios'
import {clearToken, getToken} from "@/util/token"
import router from '@/router'

//手机号码138-0000-0002(账户名入时去除-)，验证码246810
const request = axios.create({
    baseURL: 'http://geek.itheima.net/v1_0',
    timeout: 6000
})


// 添加请求拦截器
request.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    //获取token信息,如果存在请求头添加token信息
    const token = getToken()
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
}, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
});

// 添加响应拦截器
request.interceptors.response.use(function (response) {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    return response;
}, function (error) {
    // 超出 2xx 范围的状态码都会触发该函数。
    // 对响应错误做点什么
    console.dir(error)
    if (error.response.status === 401) {
        clearToken()
        router.navigate('/login')
        window.location.reload()
    }
    return Promise.reject(error);
});

export default request




