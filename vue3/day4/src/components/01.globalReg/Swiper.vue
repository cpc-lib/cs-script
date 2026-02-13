<template>
  <h3>Swiper轮播图组件 {{ initValue }} </h3>
</template>

<script>
import {ref} from 'vue'
export default {
  name: "MySwiper",
  setup() {
    const initValue = ref(0)
    return {
      initValue
    }
  }
}
</script>
