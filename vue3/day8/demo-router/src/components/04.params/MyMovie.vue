<template>
  <div>
    <!--接收路由参数$route.params.mid {{}} 插值表达式 固定写法$rout.params.xxx
    xxx为props中的属性
    router moive/:mid
    -->
    <h3>MyMovie 组件 --- {{ route.params.mid }} --- {{ mid }}</h3>
    <button type="button" class="btn btn-danger" @click="goBack">后退</button>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()
defineProps({
  mid: {}
})

function goBack() {
  router.go(-1)
}
</script>

<style lang="less" scoped></style>
