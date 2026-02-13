import { createRouter, createWebHashHistory } from 'vue-router'
// 导入需要的组件
import UserList from '../components/UserList.vue'
import UserDetail from '../components/UserDetail.vue'


const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/users' },
    { path: '/users', component: UserList },
    { path: '/users/:id', component: UserDetail, props: true }
  ]
})

export default router
