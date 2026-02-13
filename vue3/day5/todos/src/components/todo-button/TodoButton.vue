<template>
  <div class="mt-3 btn-container">
    <div class="btn-group" role="group" aria-label="Basic example">
      <button type="button" class="btn" :class="active === 0 ? 'btn-primary' : 'btn-secondary'" @click="onBtnClick(0)">
        全部
      </button>
      <button type="button" class="btn" :class="active === 1 ? 'btn-primary' : 'btn-secondary'" @click="onBtnClick(1)">
        已完成
      </button>
      <button type="button" class="btn" :class="active === 2 ? 'btn-primary' : 'btn-secondary'" @click="onBtnClick(2)">
        未完成
      </button>
    </div>
  </div>
</template>

<script setup Lang="ts">
import {defineEmits, defineProps, ref} from 'vue'

const emits = defineEmits(['update:active'])
const props = defineProps({
  active: {
    type: Number,
    //是否必填
    required: true,
    //默认值,默认显示全部任务
    default: 0,
  },
})

function onBtnClick(index) {
  const active = ref(props.active)
  if (index == active.value) return
  emits('update:active', index)
}
</script>

<style lang="less" scoped>
.btn-container {
  width: 400px;
  text-align: center;
}
</style>
