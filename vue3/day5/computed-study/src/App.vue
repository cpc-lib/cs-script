<template>
  <div class="app-container">
    <!--header-->
    <my-header title="www.g2plus.cc" color="white" bgcolor="#000000"></my-header>
    <!--数据主体-->
    <fruit-list></fruit-list>
  </div>
</template>

<script setup Lang="ts">
import MyHeader from './components/my-header/MyHeader.vue'
import FruitList from './components/fruit-list/FruitList.vue'
</script>

<style lang="less" scoped>
.app-container {
  padding-top: 45px;
}
</style>
