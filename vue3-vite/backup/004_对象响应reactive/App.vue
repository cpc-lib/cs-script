<template>
    <div class="app">
        <h1>{{ loginForm.username }}</h1>
        <h1>{{ loginForm.password }}</h1>
        <button @click="changeUsername">修改用户名称</button>
        <button @click="changeUser">修改用户</button>
    </div>
</template>

<script lang="ts" setup name="App">
//若需要一个响应式对象，且层级较深，推荐使用`reactive`
import { reactive } from "vue";
let loginForm = reactive({
    username: "admin",
    password: "@12345678aa",
});
function changeUsername() {
    loginForm.username = "admin2";
}
function changeUser() {
    Object.assign(loginForm, {
        username: "admin3",
        password: "12345678a",
    });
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
