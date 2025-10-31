<script setup>
defineOptions({
  name: 'DictCalendarDemo'
})
import { ref } from 'vue'
const minDate = new Date("2024/10/01")

const date1 = ref('')
const date2 = ref([])
const date3 = ref([])
const date4 = ref('')
const date5 = ref([])
const date6 = ref([])
const date7 = ref('')
const date8 = ref([])
const date9 = ref([])
const date10 = ref(new Date('2025/01/01'))
const date11 = ref([new Date('2025/01/01'), new Date('2025/01/10'), new Date('2025/01/12')])
const date12 = ref([new Date('2025/01/01'), new Date('2025/01/16')])
const date13 = ref('')
const date14 = ref([])
const date15 = ref([])
const date16 = ref('')
const date17 = ref([])
const date18 = ref([])


const dictChange = (value) => {
  console.log(value)
}

const formateShowValue = (dates) => {
  return dates.join(",")
}
</script>
<template>
  <van-form class="dict-calendar-demo" input-align="left" label-align="top">
    <div class="title">基础用法</div>
    <dict-calendar :calendar-min-date="minDate" label="single" v-model="date1" placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" label="multiple" calendarType="multiple" v-model="date2"
      placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" label="range" calendarType="range" v-model="date3"
      placeholder="请选择"></dict-calendar>

    <div class="title">赋值</div>
    <dict-calendar :calendar-min-date="minDate" label="single" v-model="date10" placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" label="multiple" calendarType="multiple" v-model="date11"
      placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" label="range" calendarType="range" v-model="date12"
      placeholder="请选择"></dict-calendar>

    <div class="title">可清除</div>
    <dict-calendar :calendar-min-date="minDate" clearable label="single" v-model="date4"
      placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" clearable label="multiple" calendarType="multiple" v-model="date5"
      placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" clearable label="range" calendarType="range" v-model="date6"
      placeholder="请选择"></dict-calendar>

    <div class="title">可清除，有值不展示右箭头</div>
    <dict-calendar :calendar-min-date="minDate" clearable :showArrow="false" label="single" v-model="date7"
      placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" clearable :showArrow="false" label="multiple" calendarType="multiple"
      v-model="date8" placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" clearable :showArrow="false" label="range" calendarType="range"
      v-model="date9" placeholder="请选择"></dict-calendar>

    <div class="title">配置format</div>
    <dict-calendar :calendar-min-date="minDate" format="dd/MM/yyyy" label="single" v-model="date13"
      placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" format="dd/MM/yyyy" :formateShowValue="formateShowValue"
      label="multiple" calendarType="multiple" v-model="date14" placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" format="dd/MM/yyyy" spacer=" - " label="range" calendarType="range"
      v-model="date15" placeholder="请选择"></dict-calendar>
    <div class="title">配置valueFormat</div>
    <dict-calendar :calendar-min-date="minDate" valueFormat="timestamp" @dictChange="dictChange" label="single"
      v-model="date16" placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" valueFormat="timestamp" @dictChange="dictChange"
      :formateShowValue="formateShowValue" label="multiple" calendarType="multiple" v-model="date17"
      placeholder="请选择"></dict-calendar>
    <dict-calendar :calendar-min-date="minDate" valueFormat="timestamp" @dictChange="dictChange" label="range"
      calendarType="range" v-model="date18" placeholder="请选择"></dict-calendar>
  </van-form>
</template>
<style lang="less" scoped>
.dict-calendar-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>