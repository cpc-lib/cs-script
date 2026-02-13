<template>
    <div class="app">
        <h1>{{ msg }}</h1>
        <h1>{{ count }}</h1>
        <button @click="addCount">Add Count</button>
    </div>
</template>

<script lang="ts">
// 1. 第一步：`npm i vite-plugin-vue-setup-extend -D`
// 2. 第二步：`vite.config.ts`
// import { defineConfig } from 'vite'
// import VueSetupExtend from 'vite-plugin-vue-setup-extend'

// export default defineConfig({
//   plugins: [ VueSetupExtend() ]
// })

import { ref } from "vue";
export default {
    name: "App",
    setup() {
        let msg = ref("你好呀!");
        let count = ref(0);
        function addCount() {
            count.value++;
        }
        return { msg, count, addCount };
    },
};
</script>

<style scoped>
.app {
    background-color: #ddd;
    box-shadow: 0 0 10px;
    border-radius: 10px;
    padding: 20px;
}
</style>
