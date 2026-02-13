<template>
  <div>
    <h1>App 根组件</h1>
    <hr/>
    <!-- 使用组件 error handing -->
    <my-com>
      <!--      v-slot:slotName->#slotName-->
      <template v-slot:love>
        <div>Hello world!</div>
      </template>
      <template #hate>
        <!--        Fuck the fucking world!-->
      </template>
    </my-com>
  </div>
</template>

<script setup lang="ts">
// 导入组件
import MyCom from './MyCom.vue'

// export default {
//   name: 'MyApp',
//   // 注册组件
//   components: {
//     MyCom,
//   },
// }
</script>

<style lang="less" scoped></style>
