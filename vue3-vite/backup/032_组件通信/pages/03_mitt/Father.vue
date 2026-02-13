<template>
  <div class="father">
    <h3>父组件</h3>
    <h4>子给的玩具：{{ toy }}</h4>
    <!-- 给子组件Child绑定事件 -->
    <Child/>
  </div>
</template>

<script setup lang="ts" name="Father">
import Child from '@/components/Child.vue'
import { ref } from "vue";
// 数据
let toy = ref('')
// 用于保存传递过来的玩具

import emitter from "@/utils/emitter";
import { onUnmounted } from "vue";

// 绑定事件
emitter.on('send-toy',(value)=>{
  console.log('send-toy事件被触发',value)
  toy.value=value
})

onUnmounted(()=>{
  // 解绑事件
  emitter.off('send-toy')
})



</script>

<style scoped>
.father{
  background-color:rgb(237, 164, 164);
  padding: 20px;
  border-radius: 10px;
}
.father button{
  margin-right: 5px;
}
</style>