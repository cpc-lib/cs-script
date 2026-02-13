<template>
  <button type="button" class="btn btn-light btn-sm" @click="goBack">后退</button>
  <h4 class="text-center">用户详情{{ id }}</h4>
</template>

<script setup lang="ts">
import {useRouter} from 'vue-router'

const router = useRouter()

function goBack() {
  router.go(-1)
}

defineProps({
  id: {}
})

</script>

<style lang="less" scoped>
</style>
