<template>
  <!-- 标题 -->
  <h4 class="text-center">users</h4>

  <!-- 用户列表使用数据插槽 -->
  <my-table :data="userList">
    <template #header>
      <th>#</th>
      <th>姓名</th>
      <th>年龄</th>
      <th>头衔</th>
      <th>操作</th>
    </template>
    <template #body="{ row, index }">
      <td>{{ index + 1 }}</td>
      <td>{{ row.name }}</td>
      <td>{{ row.age }}</td>
      <td>{{ row.position }}</td>
      <td>
        <button type="button" class="btn btn-light btn-sm" style="margin:5px">
          <router-link :to="'/home/users/' + row.id">详情</router-link>
        </button>
        <button type="button" class="btn  btn-light btn-sm" style="margin:5px" @click="onRemove(row.id)">删除</button>
      </td>
    </template>
  </my-table>
</template>

<script setup lang="ts">
import MyTable from '../my-table/MyTable.vue'
import {onMounted, ref} from 'vue'
import axios from 'axios'

const userList = ref([])
onMounted(() => {
  getUserList()
})

async function getUserList() {
  const {data: res} = await axios.get('/api/users')
  if (res.code !== 0) {
    console.log('获取用户列表数据失败！')
    return
  }
  userList.value = res.data
}

function onRemove(id) {
  userList.value = userList.value.filter(x => x.id !== id)
}

</script>

<style lang="less" scoped></style>
