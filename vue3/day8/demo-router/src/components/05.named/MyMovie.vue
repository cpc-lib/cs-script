<template>
  <div>
    <h3>MyMovie 组件 --- {{ route.params.mid }} --- {{ mid }}</h3>
  </div>
</template>

<script setup lang="ts">
import { useRoute,useRouter } from 'vue-router'
const route=useRoute()
const router=useRouter()
defineProps({
  mid:{}
})
</script>

<style lang="less" scoped></style>
