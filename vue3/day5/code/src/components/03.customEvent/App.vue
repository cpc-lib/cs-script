<template>
  <div>
    <h1>app根组件{{ val }}</h1>
    <!--    bug val改变无法向下传递 04.v-model解决了该问题-->
    <!--    <button @click="val+=1">+1</button>-->
    <!--    <button @click="val-=1">-1</button>-->
    <hr/>
    <!--调用自定义事件 子组件给父组件传值-->
    <my-counter @countAdd="add" @countMinus="minus" v-model:number="val"></my-counter>
  </div>
</template>

<script lang="ts" setup>
import MyCounter from './Counter.vue'
import {ref} from 'vue'

const val = ref(10)

function add(param) {
  console.log('触发了 countChange 自定义事件', param)
  val.value = param
}

function minus(param) {
  console.log('触发了 countChange 自定义事件', param)
  val.value = param
}
</script>

<style></style>
