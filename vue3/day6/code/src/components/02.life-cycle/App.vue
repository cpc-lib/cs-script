<template>
  <div>
    <h1>App 根组件</h1>
    <hr/>
    <button class="btn btn-secondary" @click="show">Toggle</button>
    <!-- 3. 以标签形式使用组件 -->
    <life-cycle v-if="flag"></life-cycle>
  </div>
</template>

<script setup lang="ts">
// 1. import 导入组件
import LifeCycle from './LifeCycle.vue'
import {ref} from 'vue'

const flag = ref(true)
const count = ref(0)

function show() {
  ((++(count.value)) % 2 == 1) ? flag.value = false : flag.value = true
}
</script>

<style lang="less" scoped></style>
