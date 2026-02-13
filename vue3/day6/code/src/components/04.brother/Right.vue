<template>
  <div>
    <h3>right count 的值为：{{ num }}</h3>
    <button type="button" class="btn btn-primary" @click="add">+1</button>
    <button type="button" class="btn btn-primary" @click="minus">-1</button>
  </div>
</template>

<script setup Lang="ts">
import bus from './eventBus.js'
import {onMounted, ref} from 'vue'

const num = ref(0)
onMounted(() => {
  bus.on('countChange', count => {
    num.value = count
  })
})


function add() {
  num.value++
  bus.emit('countChange', num.value)
}

function minus() {
  num.value--
  bus.emit('countChange', num.value)
}

</script>

<style lang="less" scoped></style>
