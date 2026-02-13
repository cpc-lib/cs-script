<template>
  <div>
    <h1>App 根组件</h1>
    <hr/>

    <my-test>
      <template #default="scope">
        <p>{{ scope.msg }}</p>
        <p>{{ scope.info.address }}</p>
        <p>{{ scope.info.phone }}</p>
        <p>{{ scope }}</p>
      </template>
    </my-test>
    <hr/>


    <!-- 使用自定义组件 -->
    <my-test>
      <!--解构写法-->
      <template #default="{ info,msg  }">
        <p>{{ msg }}</p>
        <p>{{ info.phone }}</p>
        <p>{{ info.address }}</p>
      </template>
    </my-test>

<!--    一般使用解构写法-->
    <my-table>
      <template #default="{ user }">
        <td>{{ user.id }}</td>
        <td>{{ user.name }}</td>
        <td>
          <input type="radio" :checked="user.state" @click="user.state=!user.state"/>
        </td>
      </template>
    </my-table>
  </div>
</template>

<script setup lang="ts">
// 导入组件
import MyTest from './MyTest.vue'
import MyTable from './MyTable.vue'
</script>

<style lang="less" scoped></style>
