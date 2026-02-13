<template>
  <div>
    <h3>watch 侦听器的用法</h3>
    <input type="text" class="form-control" v-model.trim="info.username"/>
  </div>
</template>

<script setup Lang="ts">
//导入axios发起请求
import axios from 'axios'
import {ref, watch} from 'vue'

const info = ref(
    {
      username: 'zs',
      age: 20,
    }
)
watch(
    () => info.value.username, // 监视info.username
    async (newVal) => {
      try {
        // 发送请求获取用户信息
        const {data: res} = await axios.get('/api/finduser/' + newVal);
        console.log(res.data);
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    }
)
</script>

<style lang="less" scoped></style>
