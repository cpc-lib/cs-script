<template>
    <div class="app">
        姓：<input type="text" v-model="formData.firstName" /> <br />
        名：<input type="text" v-model="formData.lastName" /> <br />
        全名：<span>{{ fullName }}</span> <br />
        <button @click="changeFullName">全名改为：li-si</button>
    </div>
</template>

<script lang="ts" setup name="App">
import { reactive, computed } from "vue";

let formData = reactive({ firstName: "zhang", lastName: "san" });

//计算属性——读取和修改
let fullName = computed({
    get() {
        return formData.firstName + "-" + formData.lastName;
    },
    set(val) {
        formData.firstName = val.split("-")[0];
        formData.lastName = val.split("-")[1];
    },
});

function changeFullName() {
    fullName.value = "li-si";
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
