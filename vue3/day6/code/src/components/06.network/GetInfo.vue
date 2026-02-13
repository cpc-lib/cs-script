<template>
  <div>
    <h3>Get Info 组件</h3>
    <hr/>
    <button type="button" class="btn btn-primary" @click="getInfo">发起 GET 请求</button>
    <button type="button" class="btn btn-primary" @click="clear">clear</button>
    <div>
      {{ res }}
    </div>
  </div>
</template>

<script setup Lang="ts">
import axios from 'axios'
import {ref} from 'vue'

const res = ref({})

async function getInfo() {
  try {
    const {data} = await axios.get('/api/get', {
      params: {
        name: "ZhangSan",
        age: 33,
      },
    });
    res.value = data; // 更新响应式数据
    console.log(data);
  } catch (error) {
    console.error('Failed to fetch data:', error);
  }
}

function clear() {
  res.value = {}
}

// const getInfo = async () => {
//   try {
//     const { data } = await this.$http.get('/api/get', {
//       params: {
//         name: "ZhangSan",
//         age: 33,
//       },
//     });
//     res.value = data; // 更新响应式数据
//     console.log(data);
//   } catch (error) {
//     console.error('Failed to fetch data:', error);
//   }
// }


</script>

<style lang="less" scoped></style>
