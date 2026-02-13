<template>
  <div>
    <h3>Son 子组件 --- {{ number }}</h3>
    <button type="button" class="btn btn-danger" @click="add">+1</button>
    <button type="button" class="btn btn-danger" @click="minus">+1</button>
  </div>
</template>

<script setup Lang="ts">

let changeFlag = false;

let tempNumber = ref(0)

import {ref, watchEffect} from 'vue'

const props = defineProps({
  number: {}
})

const emits = defineEmits(['update:number'])
//通过watcheffect监听props.number变化
watchEffect(() => {
  changeFlag = true;
  tempNumber = ref(props.number)
})

if (changeFlag) {
  const number = ref(tempNumber)
} else {
  const number = ref(props.number)
}


function add() {
  const number = ref(props.number)
  number.value++
  emits('update:number', number.value)
}


function minus() {
  const number = ref(props.number)
  number.value--
  emits('update:number', number.value)
}

</script>

<style lang="less" scoped></style>
