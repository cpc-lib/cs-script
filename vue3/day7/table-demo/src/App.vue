<template>
  <div>
    <h1>App 根组件</h1>
    <hr/>

    <!--v-model一般用在form表单中使用-->
    <!--数据与属性的绑定-->
    <my-table :data="goodslist">
      <!--v-slot: 可简写成#-->
      <template #header>
        <th>序号</th>
        <th>商品名称</th>
        <th>价格</th>
        <th>标签</th>
        <th>操作</th>
      </template>

      <template #body="{ row, index }">
        <td>{{ index + 1 }}</td>
        <td>{{ row.goods_name }}</td>
        <td>￥{{ row.goods_price }}</td>
        <td>
          <input
              type="text"
              class="form-control form-control-sm form-ipt"
              v-if="row.inputVisible"
              v-focus
              v-model.trim="row.inputValue"
              @blur="onInputConfirm(row)"
              @keyup.enter="onInputConfirm(row)"
              @keyup.esc="row.inputValue = ''"
          />
          <button type="button" class="btn btn-primary btn-sm" v-else @click="row.inputVisible = true">+Tag</button>
          <!-- 循环渲染标签信息 -->
          <span class="badge badge-warning ml-2" v-for="item in row.tags" :key="item">{{ item }}</span>
        </td>
        <td>
          <button type="button" class="btn btn-danger btn-sm" @click="onRemove(row.id)">删除</button>
        </td>
      </template>
    </my-table>
  </div>
</template>

<script setup lang="ts">
import MyTable from './components/my-table/MyTable.vue'
import {onMounted, ref} from 'vue'
import axios from 'axios'

const goodslist = ref([])

onMounted(() => {
  getGoodsList()
})

async function getGoodsList() {
  const {data: res} = await axios.get('/api/goods')
  if (res.code !== 0) {
    console.log('获取商品列表数据失败！')
    return
  }
  goodslist.value = res.data
}

function onRemove(id) {
  goodslist.value = goodslist.value.filter(x => x.id !== id)
}

function onInputConfirm(row) {
  const val = row.inputValue
  row.inputValue = ''
  row.inputVisible = false
  if (!val || row.tags.indexOf(val) !== -1) return
  row.tags.push(val)
}
</script>

<style lang="less" scoped>
.form-ipt {
  width: 80px;
  display: inline;
}
</style>
