<template>
  <el-card class="box-card">
    <div slot="header" class="clearfix">
      <span>用户详情</span>
      <el-button style="float: right; padding: 3px 0" type="text" @click="goBack">返回</el-button>
    </div>
    <div class="text item">
      <p>姓名：{{ userInfo.name }}</p>
      <p>年龄：{{ userInfo.age }}</p>
      <p>头衔：{{ userInfo.position }}</p>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import axios from 'axios'
import { defineProps, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

onMounted(() => {
  getUserInfo()
})
const router = useRouter()
defineProps({
  id: {}
})

async function getUserInfo() {
  const { data: res } = await axios.get('/api/users/' + this.id)
  if (res.code !== 0) return this.$message.error('获取用户详情数据失败！')
  userInfo.value = res.data
  console.log(userInfo.value)
}

function goBack() {
  router.go(-1)
}


const userInfo = ref({})

</script>

<style lang="less" scoped></style>
