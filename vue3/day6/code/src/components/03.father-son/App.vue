<template>
  <div>
    <h1>App 根组件 -- {{ count }}</h1>
    <button type="button" class="btn btn-primary" @click="count += 1">+1</button>
    <hr/>

    <!-- 3. 以标签形式使用子组件 -->
    <my-son v-model:number="count"></my-son>
  </div>
</template>

<script setup Lang="ts">
// 1. 导入子组件
import MySon from './Son.vue'
import {ref} from 'vue'
const count = ref(0)
</script>

<style lang="less" scoped></style>
