<template>
  <div class="app-container">
    <es-header title="购物车案例"></es-header>
    <es-goods
        v-for="item in goodslist"
        :key="item.id"
        :id="item.id"
        :thumb="item.goods_img"
        :title="item.goods_name"
        :price="item.goods_price"
        :count="item.goods_count"
        :checked="item.goods_state"
        @stateChange="onGoodsStateChange"
        @countChange="onGoodsCountChange"
    ></es-goods>
    <es-footer :amount="amount" :total="total" @fullChange="onFullStateChange"></es-footer>
  </div>
</template>

<script setup Lang="ts">
import EsHeader from './components/es-header/EsHeader.vue'
import EsFooter from './components/es-footer/EsFooter.vue'
import EsGoods from './components/es-goods/EsGoods.vue'
import axios from 'axios'
import {computed, onMounted, ref} from 'vue'

const goodslist = ref([])

onMounted(() => {
  getGoodsList()
})

async function getGoodsList() {
  const {data: res} = await axios.get('/api/cart')
  if (res.code !== 0) return alert('数据请求失败！')
  goodslist.value = res.data
}

// 监听选中状态变化的事件
function onFullStateChange(isFull) {
  // 调用子组件的onCheckBoxChange 然后重新渲染goodList数据 没有发起请求
  goodslist.value.forEach(x => (x.goods_state = isFull))
}

// 调用子组件的自定义事件stateChange事件，触发监听商品勾选状态变化的事件onGoodsStateChange
function onGoodsStateChange(e) {
  const findResult = goodslist.value.find(x => x.id === e.id)
  if (findResult) {
    findResult.goods_state = e.value
  }
}

// 监听商品数量变化的事件
function onGoodsCountChange(e) {
  const findResult = goodslist.value.find(x => x.id === e.id)
  if (findResult) {
    findResult.goods_count = e.value
  }
}


const amount = computed(() => {
  let a = 0
  goodslist.value
      .filter(x => x.goods_state)
      .forEach(x => {
        a += x.goods_price * x.goods_count
      })
  return a
})
// 已勾选商品的总数量
const total = computed(() => {
  let t = 0
  goodslist.value
      .filter(x => x.goods_state)
      .forEach(x => {
        t += x.goods_count
      })
  return t
})

//封装，暴露， 状态维护，computed,自定义事件
</script>

<style lang="less" scoped>
.app-container {
  padding-top: 45px;
  padding-bottom: 50px;
}
</style>
