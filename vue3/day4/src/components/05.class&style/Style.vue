<template>
  <div>
    <h3 class="thin" :class="classObj">MyStyle 组件</h3>
    <button @click="classObj.italic = !classObj.italic">Toggle Italic</button>
    <button @click="classObj.delete = !classObj.delete">Toggle Delete</button>
    <hr/>
    <div :style="{ color: active, fontSize: fntSize + 'px', 'background-color': backgroundColor}">啥也不是</div>
    <button @click="fntSize+=1">字号 +1</button>
    <button @click="fntSize-=1">字号 -1</button>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'

const classObj = ref(
    {
      italic: true,
      delete: true,
    }
)
const active = ref('red')
const fntSize = ref(18)
const backgroundColor = ref('pink')
</script>

<style lang="less">
// 字体变细
.thin {
  font-weight: 200;
}

// 倾斜字体
.italic {
  font-style: italic;
}

.delete {
  text-decoration: line-through;
}
</style>
