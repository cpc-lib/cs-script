<template>
  <div class="app">
    <h2>当前求和为：{{ sum }}</h2>
    <button @click="changeSum">点我sum+1</button>
    <div v-if="showElement">Who are you?</div>
    <div><button @click="toggleFunc">show/hide</button></div>
    <div>
      * 概念：`Vue`组件实例在创建时要经历一系列的初始化步骤，在此过程中`Vue`会在合适的时机，调用特定的函数，
      从而让开发者有机会在特定阶段运行自己的代码，这些特定的函数统称为：生命周期钩子
      * 规律：
      > 生命周期整体分为四个阶段，分别是：**创建、挂载、更新、销毁**，每个阶段都有两个钩子，一前一后。
      <p>`Vue2`的生命周期</p>
      <ul>

        <li>创建阶段：`beforeCreate`、`created`</li>
        <li>挂载阶段：`beforeMount`、`mounted`</li>
        <li>更新阶段：`beforeUpdate`、`updated`</li>
        <li>销毁阶段：`beforeDestroy`、`destroyed`</li>
      </ul>
      <p> `Vue3`的生命周期</p>
      <ul>
        <li>创建阶段：`setup`</li>
        <li>挂载阶段：`onBeforeMount`、`onMounted`</li>
        <li>更新阶段：`onBeforeUpdate`、`onUpdated`</li>
        <li>卸载阶段：`onBeforeUnmount`、`onUnmounted`</li>
      </ul>
      <p>* 常用的钩子：`onMounted`(挂载完毕)、`onUpdated`(更新完毕)、`onBeforeUnmount`(卸载之前)</p>
    </div>
  </div>
</template>

<!-- vue3写法 -->
<script lang="ts" setup name="Person">
import {
  ref,
  onBeforeMount,
  onMounted,
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  onUnmounted
} from 'vue'

// 数据
let sum = ref(0)

let showElement = ref(true)
// 方法
function changeSum() {
  sum.value += 1
}
console.log('setup')
// 生命周期钩子
onBeforeMount(()=>{
  console.log('挂载之前')
})
onMounted(()=>{
  console.log('挂载完毕')
})
onBeforeUpdate(()=>{
  console.log('更新之前')
})
onUpdated(()=>{
  console.log('更新完毕')
})
onBeforeUnmount(()=>{
  console.log('卸载之前')
})
onUnmounted(()=>{
  console.log('卸载完毕')
})
function toggleFunc(){
  showElement.value = !showElement.value
}

</script>

<style scoped>
.app {
  background-color: #ddd;
  box-shadow: 0 0 10px;
  border-radius: 10px;
  padding: 20px;
}
</style>
