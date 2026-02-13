<template>
  <div>
    <h1>App 根组件</h1>
    <hr/>
    <!--传递数据给子组件-->
    <!-- <my-count count="abc" state="3"></my-count> -->
    <!--    传递固定值不需要使用v-bind-->
    <my-count :state="flag" info="abc" type="unknown"></my-count>

  </div>
</template>

<script setup lang="ts">
import MyCount from './Count.vue'
import {ref} from 'vue'
const flag = ref(true)
</script>
