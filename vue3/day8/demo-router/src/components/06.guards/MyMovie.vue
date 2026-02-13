<template>
  <div>
    <h3>MyMovie 组件 --- {{ route.params.mid }} --- {{ mid }}</h3>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
const route = useRoute()
defineProps({
  mid: {}
})
</script>

<style lang="less" scoped></style>
