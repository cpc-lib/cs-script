<template>
  <div>
    <h1>任务首页</h1>

    <hr/>
    <!--调用自定义事件的暴露接口add-->

    <!--添加任务input框-->
    <todo-input @add="onAddNewTask"></todo-input>

    <!--任务列表-->
    <todo-list v-bind:list="taskList" class="mt-2"></todo-list>

    <!--切换tab-->
    <todo-button v-model:active="activeBtnIndex"></todo-button>


  </div>
</template>

<script setup Lang="ts">
// 导入 TodoList 组件
import TodoList from './components/todo-list/TodoList.vue'
// 导入 TodoInput 组件
import TodoInput from './components/todo-input/TodoInput.vue'
// 导入 TodoButton 组件
import TodoButton from './components/todo-button/TodoButton.vue'

import {computed, ref} from 'vue'

const todoList = ref([
  {id: 1, task: '周一早晨9点开会', done: false},
  {id: 2, task: '周一晚上8点聚餐', done: false},
  {id: 3, task: '准备周三上午的演讲稿', done: true},
])

const activeBtnIndex = ref(0)

const nextId = ref(4)

const taskList = computed(() => {
  switch (activeBtnIndex.value) {
      //根据用户选中的tab进行切换渲染页面数据
    case 0:
      return todoList.value
    case 1:
      return todoList.value.filter(x => x.done === true)
    case 2:
      return todoList.value.filter(x => x.done !== true)
  }
})

function onAddNewTask(taskName) {
  //添加到todolist中
  todoList.value.push({
    id: nextId.value,
    task: taskName,
    done: false,
  })
  nextId.value++
}

</script>

<style lang="less" scoped></style>
