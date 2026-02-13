<template>
  <div>
    <input type="text" v-model.number="count"/>
    <p>{{ count }} 乘以 2 的值为：{{ plus }}</p>
    <p>{{ count }} 乘以 2 的值为：{{ count + 2 === 3 }}</p>
  </div>
</template>

<script setup lang="ts">
import {ref,computed} from 'vue'
const count = ref(1)
const plus = computed(() => count.value * 2)
</script>

<style></style>
