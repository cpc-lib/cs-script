<template>
  <div>
    <h3>标题：{{ title }}</h3>
    <h5>作者：{{ author }}</h5>
    <h5>发布时间：{{ dateFormat(publishTime) }}</h5>
  </div>
</template>

<script setup lang="ts">
import {computed} from 'vue'
//定义组件属性列表
const props = defineProps({
  title: String,
  author: String,
  publishTime: String
})

const dateFormat = computed(() => {
  return function (publishTime) {
    console.log(publishTime);
    const dt = new Date(publishTime)
    const y = dt.getFullYear()
    const m = padZeros(dt.getMonth() + 1)
    const d = padZeros(dt.getDate())
    const hh = padZeros(dt.getHours())
    const mm = padZeros(dt.getMinutes())
    const ss = padZeros(dt.getSeconds())
    return `${y}-${m}-${d} ${hh}:${mm}:${ss}`
  }
})

function padZeros(n) {
  return n > 9 ? n : '0' + n
}
</script>
