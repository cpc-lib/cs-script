<template>
  <div class="home-container">
    <h3 v-color="'blue'">MyHome 组件 --- {{ count }}</h3>
    <hr />
    <!--使用自定义指令-->
    <input type="text" class="form-control" v-focus v-color="'black'" />
    <button type="button" class="btn btn-primary" @click="count += 1">+1</button>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'
const count=ref(0)
</script>

<style lang="less" scoped>
.home-container {
  border: 1px solid #efefef;
  box-shadow: 0px 1px 10px #efefef;
  border-radius: 4px;
  padding: 20px;
  margin: 20px;
}

input.form-control {
  width: 280px;
}
</style>
