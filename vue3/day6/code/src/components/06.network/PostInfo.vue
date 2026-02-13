<template>
  <div>
    <h3>Post Info 组件</h3>
    <hr/>
    <button type="button" class="btn btn-success" @click="postInfo">发起 POST 请求</button>
    <button type="button" class="btn btn-success" @click="clear">clear</button>
    <div>
      {{ res }}
    </div>
  </div>
</template>

<script setup Lang="ts">
import {ref} from 'vue'
import axios from 'axios'

const res = ref({})

const postInfo = async () => {
  try {
    const data = await axios.post('/api/post', {name: 'zs', age: 20})
    res.value = data; // 更新响应式数据
    console.log(data);
  } catch (error) {
    console.error('Failed to fetch data:', error);
  }
}

function clear() {
  res.value = {}
}

</script>

<style lang="less" scoped></style>
