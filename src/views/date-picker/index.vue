<script setup>
defineOptions({
  name: 'DictDatePickerDemo'
})
import { ref } from 'vue'
const date1 = ref('')
const date2 = ref('')
const date3 = ref('')
const date4 = ref([])
const date5 = ref([])
</script>
<template>
  <van-form class="dict-date-picker-demo" input-align="left" label-align="top">
    <div class="title">date类型</div>
    <dict-date-picker label="日期" v-model="date1" placeholder="请选择"></dict-date-picker>
    <div class="title">time类型</div>
    <dict-date-picker label="时间" type="time" v-model="date2" placeholder="请选择"></dict-date-picker>
    <div class="title">datetime类型</div>
    <dict-date-picker label="日期时间" type="datetime" v-model="date3" placeholder="请选择"></dict-date-picker>
    <div class="title">dateRange类型</div>
    <dict-date-picker label="日期范围" type="dateRange" v-model="date4" placeholder="请选择"></dict-date-picker>
    <div class="title">timeRange类型</div>
    <dict-date-picker label="日期范围" type="timeRange" v-model="date5" placeholder="请选择"></dict-date-picker>
  </van-form>
</template>
<style lang="less" scoped>
.dict-date-picker-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>