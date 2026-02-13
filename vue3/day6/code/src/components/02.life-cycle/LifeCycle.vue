<template>
  <div>
    <h3>LifeCycle 组件 --- {{ count }}</h3>
    <button type="button" class="btn btn-primary" @click="count += 1">+1</button>
  </div>
</template>

<script setup Lang="ts">
import {onMounted, onUnmounted, onUpdated, ref} from 'vue'

const count = ref(0)
onMounted(() => {
  console.log('mounted: 组件第一次被渲染到了页面上', count.value)
})

onUpdated(() => {
  console.log('updated: 组件被重新渲染完毕了', count.value)
})

onUnmounted(() => {
  console.log('unmounted: 组件被销毁完毕了', count.value)
})
</script>

<style lang="less" scoped></style>
