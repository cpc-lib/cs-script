<template>
  <div class="child">
    <h3>子组件</h3>
    <h4>玩具：{{ toy }}</h4>
    <button @click="emitter.emit('send-toy',toy)">测试</button>
  </div>
</template>

<script setup lang="ts" name="Child">
import {ref} from "vue";
// 数据
let toy = ref('UltraMan')
import emitter from "@/utils/emitter";

// function sendToy() {
//   // 触发事件
//   emitter.emit('send-toy', toy.value)
// }

</script>

<style scoped>
.child {
  background-color: skyblue;
  padding: 10px;
  box-shadow: 0 0 10px black;
  border-radius: 10px;
}
</style>
