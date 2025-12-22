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

const date6 = ref('')
const date7 = ref('')
const date8 = ref('')
const date9 = ref('')
const date10 = ref('')

const date11 = ref([])
const date12 = ref([])
const date13 = ref([])
const date14 = ref([])
const date15 = ref([])
const date16 = ref([])

</script>
<template>
  <van-form class="dict-date-picker-demo" :disabled="false" input-align="left" label-align="top">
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
    <div class="title">year类型</div>
    <dict-date-picker label="年份" type="year" v-model="date6" placeholder="请选择"></dict-date-picker>
    <div class="title">month类型</div>
    <dict-date-picker label="月份" type="month" v-model="date7" placeholder="请选择"></dict-date-picker>
    <div class="title">day类型</div>
    <dict-date-picker label="日份" type="day" v-model="date8" placeholder="请选择"></dict-date-picker>
    <div class="title">yearMonth类型</div>
    <dict-date-picker label="年月" type="yearMonth" v-model="date9" placeholder="请选择"></dict-date-picker>
    <div class="title">monthDay类型</div>
    <dict-date-picker label="月日" type="monthDay" v-model="date10" placeholder="请选择"></dict-date-picker>

    <div class="title">yearRange类型</div>
    <dict-date-picker label="年份区间" type="yearRange" v-model="date11" placeholder="请选择"></dict-date-picker>
    <div class="title">monthRange类型</div>
    <dict-date-picker label="月份区间" type="monthRange" v-model="date12" placeholder="请选择"></dict-date-picker>

    <div class="title">dayRange类型</div>
    <dict-date-picker label="日份区间" type="dayRange" v-model="date13" placeholder="请选择"></dict-date-picker>

    <div class="title">yearMonthRange类型</div>
    <dict-date-picker label="年月区间" type="yearMonthRange" v-model="date14" placeholder="请选择"></dict-date-picker>

    <div class="title">monthDayRange类型</div>
    <dict-date-picker label="月日区间" type="monthDayRange" v-model="date15" placeholder="请选择"></dict-date-picker>

    <div class="title">datetimeRange类型</div>
    <dict-date-picker label="年月日时分区间" type="datetimeRange" v-model="date16" placeholder="请选择"></dict-date-picker>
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