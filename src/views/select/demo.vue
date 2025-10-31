<script setup>
defineOptions({
  name: "DictSelectDemo2"
})
import { ref } from 'vue'
const sex = ref('')
</script>
<template>
  <van-form input-align="right">
    <dict-select label="性别" v-model="sex" dict-type="SEX" clearable placeholder="请选择" />
  </van-form>
</template>