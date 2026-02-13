<template>
  <form class="form-inline" @submit.prevent="onFormSubmit">
    <div class="input-group mb-2 mr-sm-2">
      <div class="input-group-prepend">
        <div class="input-group-text">任务</div>
      </div>
      <input type="text" class="form-control" placeholder="请输入任务信息" style="width: 356px"
             v-model.trim="taskName"/>
    </div>
    <button type="submit" class="btn btn-primary mb-2">添加新任务</button>
  </form>
</template>

<script setup Lang="ts">
import {defineEmits, ref} from 'vue'

const taskName = ref('')
const emits = defineEmits(['add'])

function onFormSubmit() {
  if (!Boolean(taskName.value)) {
    return alert("任务名称不能为空!")
  }
  //自定义事件与taskName关联
  emits('add', taskName.value)
  //添加成功或将taskName设置为空
  taskName.value = ''
}

</script>

<style lang="less" scoped></style>
