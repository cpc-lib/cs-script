<template>
  <div>
    <h1>App 根组件 -- {{ color }}</h1>
    <button type="button" class="btn btn-primary"
            @click="toggleColor" :style="{'background-color':color}">Toggle button color
    </button>
    <hr/>
    <level-two></level-two>
  </div>
</template>

<script setup Lang="ts">
import LevelTwo from './LevelTwo.vue'
import {computed, provide, ref} from 'vue'

const count = ref(1)
const color = ref('red')

function toggleColor() {
  ((count.value++) % 2 == 0) ? color.value = "red" : color.value = "blue";
}

const nextColor = computed(() => color.value)

//需要使用computed
provide('color', nextColor)
provide('count', computed(() => count.value))
</script>

<style lang="less" scoped></style>
