<template>
    <div class="app">
        <h1>{{ msg }}</h1>
        <h1>{{ count }}</h1>
        <button @click="addCount">Add Count</button>
    </div>
</template>

<script lang="ts" setup name="VueApp">
import { ref } from "vue";
let msg = ref("你好呀!");
let count = ref(0);
function addCount() {
    count.value++;
}
</script>

<style scoped>
.app {
    background-color: #ddd;
    box-shadow: 0 0 10px;
    border-radius: 10px;
    padding: 20px;
}
</style>
