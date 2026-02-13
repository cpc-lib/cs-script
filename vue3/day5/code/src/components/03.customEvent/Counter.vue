<template>
  <div>
    <p>count的值是:{{ number }}</p>
    <button @click="add">+1</button>
    <!--动态组件-->
    <span><button @click="minus">-1</button></span>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'

const emits = defineEmits(['countAdd', 'countMinus'])
const props = defineProps({
  number: {
    type: Number,
    default: 0
  }
})
const number = ref(props.number)

function add() {
  number.value++;
  emits('countAdd', number.value)
}

function minus() {
  number.value--;
  if (number.value < 0) {
    console.log("reset value to zero");
    number.value = 0;
    emits("countMinus", number.value);
  }
  emits("countMinus", number.value);
}
</script>

<style></style>
