<template>
  <div class="counter-container">
    <!-- 数量 -1 按钮 -->
    <button type="button" class="btn btn-light btn-sm" @click="onSubClick">-</button>
    <!-- 输入框 -->
    <input type="number" class="form-control form-control-sm ipt-num" v-model.number.lazy="number"/>
    <!-- 数量 +1 按钮 -->
    <button type="button" class="btn btn-light btn-sm" @click="onAddClick">+</button>
  </div>
</template>

<script setup>
import {ref, watch} from 'vue';

const props = defineProps({
  num: {
    type: Number,
    default: 0,
  },
  min: {
    type: Number,
    default: NaN,
  },
});

const emits = defineEmits(['numChange']);

const number = ref(props.num);

watch(number, (newVal) => {
  // 1. 将输入的新值转化为整数
  const parseResult = parseInt(newVal);

  // 2. 如果转换的结果不是数字，或小于1，则强制 number 的值等于1
  if (isNaN(parseResult) || parseResult < 1) {
    number.value = 1;
    return;
  }

  // 3. 如果新值为小数，则把转换的结果赋值给 number
  if (String(newVal).indexOf('.') !== -1) {
    number.value = parseResult;
    return;
  }

  // 触发自定义事件，把最新的 number 数值传递给组件的使用者
  emits('numChange', number.value);
});

const onSubClick = () => {
  if (!isNaN(props.min) && number.value - 1 < props.min) return;
  number.value--;
};

const onAddClick = () => {
  number.value++;
};
</script>

<style lang="less" scoped>
.counter-container {
  display: flex;
  // 按钮的样式
  .btn {
    width: 25px;
  }

  // 输入框的样式
  .ipt-num {
    width: 34px;
    text-align: center;
    margin: 0 4px;
  }
}
</style>
