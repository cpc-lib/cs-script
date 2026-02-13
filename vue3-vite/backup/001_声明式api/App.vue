<template>
    <div class="app">
        <h1>{{ msg }}</h1>
        <h1>{{ count }}</h1>
        <button @click="addCount">Add Count</button>
    </div>
</template>

<script lang="ts">
export default {
    name: "App",
    data() {
        return {
            msg: "你好呀!",
            count: 0,
        };
    },
    methods: {
        addCount() {
            this.count++;
        },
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
