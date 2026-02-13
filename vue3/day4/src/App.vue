<template>
  <h1>这是 <i>App.vue</i> 根组件</h1>
  <hr/>
  <h3>username:{{ username }}</h3>
  <hr/>
  <p>count值是：{{ count }}</p>
  <button @click="count++">+1</button>
  <button @click="count--">-1</button>
  <button @click="reverseUserName">Reverse UserName</button>
<!--  <my-swiper></my-swiper>-->
<!--  <my-test></my-test>-->
  <hr/>
  <my-search></my-search>
</template>


<script setup>
import MySearch from './components/02.privateReg/Search.vue'
import {ref} from 'vue'

const count = ref(0)
const username = ref("ZhangSan")

function reverseUserName() {
  username.value = username.value.split('').reverse().join('')
}
</script>


<style lang="less" scoped>
h1 {
  color: red;

  i {
    color: blue;
  }
}
</style>
