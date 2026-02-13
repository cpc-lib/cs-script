<template>
    <div class="app">
        <h1>情况一：监视【ref】定义的【基本类型】数据</h1>
        <h2>当前求和为：{{ sum }}</h2>
        <button @click="changeSum">点我sum+1</button>
    </div>
</template>

<script lang="ts" setup name="App">
import { ref, watch } from "vue";

let sum = ref(0);

function changeSum() {
    sum.value++;
}

const stopWatch = watch(
    () => sum.value,
    (newVal, oldVal) => {
        console.log(`sum发生变化了 ${oldVal}->${newVal}`);
        if (newVal >= 10) {
            stopWatch();
        }
    }
);
</script>

<style scoped>
.app {
    background-color: #ddd;
    box-shadow: 0 0 10px;
    border-radius: 10px;
    padding: 20px;
}
</style>
