<template>
  <div>
    <h3>这是 TEST 组件</h3>
    <slot name="default" :info="info" :msg="message"></slot>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'
const info = ref({
  phone: '138xxxx6666',
  address: '中国北京',
})
const message = ref('hello world')
</script>

<style></style>
