<template>
  <div class="category">
<!--    <slot name="s1">There's nothing holding me back!</slot>-->
    <slot name="s2">默认内容1</slot>
  </div>
</template>

<script setup lang="ts" name="Category">
  
</script>

<style scoped>
  .category {
    background-color: skyblue;
    border-radius: 10px;
    box-shadow: 0 0 10px;
    padding: 10px;
    height: 600px;
  }
</style>