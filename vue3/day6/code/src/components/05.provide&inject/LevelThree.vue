<template>
  <div>
    <h5>Level Three 三级组件 --- {{ color }} --- {{ count }}</h5>
  </div>
</template>

<script setup lang="ts">
import {inject} from 'vue';
const color = inject('color')
const count = inject('count')
</script>

<style lang="less" scoped></style>
