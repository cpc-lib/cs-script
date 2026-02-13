<template>
  <div>
    <h1>App 根组件 ---- {{ count }}</h1>
    <button @click="count += 1">+1</button>
    <button @click="count -= 1">-1</button>
    <hr/>
    <!--v-model数据通信-->
    <my-counter v-model:number="count"></my-counter>
  </div>
</template>

<script setup lang="ts">
import MyCounter from './Counter.vue'
import {ref} from 'vue'
const count = ref(10)
</script>

<style></style>
