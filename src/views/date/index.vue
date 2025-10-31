<script setup>
defineOptions({
  name: 'DictDateDemo'
})

import { onMounted, ref, onBeforeUnmount } from 'vue'
const date22 = ref('2024-01-27')
const date1 = ref('')
const date2 = ref('')
const date3 = ref('')
const date4 = ref('')
const date5 = ref('')
const date6 = ref('')
const date7 = ref('')
const date8 = ref('')
const date9 = ref('')
const date10 = ref('')
const date11 = ref('')
const date12 = ref('2024/05/20')
const date13 = ref(new Date("2025/05/20").getTime())
const date14 = ref(new Date("2026/05/20"))
const date15 = ref()
const date16 = ref()
const date17 = ref("2023年09月10日")
const date18 = ref()
const date19 = ref()
const date20 = ref()
const dictChange = (value) => {
  alert('dictChange：' + value)
}

const handleChangeStatus = () => {
  const dateList = date22.value.split('-')
  const year = dateList[0]
  const month = dateList[1]
  let day = Number(dateList[2])
  day++
  if (day > 28) {
    day = 1
  }
  date22.value = year + '-' + String(month).padStart(2, "0") + '-' + String(day).padStart(2, "0")
}

let timer = null
onMounted(() => {
  timer = window.setInterval(() => {
    handleChangeStatus()
  }, 2560)
})

onBeforeUnmount(() => {
  if (timer) {
    window.clearInterval(timer)
  }
})

</script>
<template>
  <van-form class="dict-date-demo" input-align="left" label-align="top">
    <div class="title">普通用法</div>
    <dict-date label="发财日期" v-model="date1" placeholder="请选择"></dict-date>
    <div class="title">动态赋值</div>
    <dict-date label="动态赋值" v-model="date22" placeholder="请选择"></dict-date>
    <div class="title">可清除</div>
    <dict-date label="发财日期" v-model="date2" clearable placeholder="请选择"></dict-date>
    <dict-date label="有清除按钮时不展示右边箭头" v-model="date3" clearable :showArrow="false" placeholder="请选择"></dict-date>
    <div class="title">可选择永久</div>
    <dict-date label="展示永久" v-model="date4" showForever placeholder="请选择"></dict-date>
    <dict-date label="配置永久文字替换" v-model="date5" showForever foreverLabel="长久" :showArrow="false"
      placeholder="请选择"></dict-date>
    <dict-date label="永久对应的值" v-model="date6" showForever foreverValue="2099-12-31" placeholder="请选择"
      @dictChange="dictChange"></dict-date>
    <div class="title">配置间隔符</div>
    <dict-date label="间隔符改为/" v-model="date7" spacer="/" placeholder="请选择"></dict-date>
    <div class="title">配置自定义format</div>
    <dict-date label="yyyy : MM : dd" v-model="date8" format="yyyy : MM : dd" placeholder="请选择"></dict-date>

    <div class="title">设置valueFormat</div>
    <dict-date label="配置绑定值的格式为标准时间格式" v-model="date9" :sameInput="false" placeholder="请选择"
      @dictChange="dictChange"></dict-date>
    <dict-date label="配置绑定值的格式为yyyy/MM/dd" v-model="date10" :sameInput="false" valueFormat="yyyy/MM/dd"
      placeholder="请选择" @dictChange="dictChange"></dict-date>
    <dict-date label="配置绑定值的格式为时间戳" v-model="date11" :sameInput="false" valueFormat="timestamp" placeholder="请选择"
      @dictChange="dictChange"></dict-date>
    <dict-date label="配置绑定值的格式为yyyy/MM/dd（赋值）" v-model="date12" :sameInput="false" valueFormat="yyyy/MM/dd"
      placeholder="请选择" @dictChange="dictChange"></dict-date>
    <dict-date label="配置绑定值的格式为时间戳(赋值)" v-model="date13" :sameInput="false" valueFormat="timestamp" placeholder="请选择"
      @dictChange="dictChange"></dict-date>

    <dict-date label="配置绑定值的格式为标准时间格式(赋值)" v-model="date14" :sameInput="false" placeholder="请选择"
      @dictChange="dictChange"></dict-date>

    <div class="title">datePickerColumnsType</div>
    <dict-date label="yyyy年" v-model="date15" :datePickerColumnsType="['year']" format="yyyy年"
      placeholder="请选择"></dict-date>
    <dict-date label="yyyy年MM月" v-model="date16" :datePickerColumnsType="['month', 'year']" format="yyyy年MM月"
      placeholder="请选择" @dictChange="dictChange"></dict-date>
    <dict-date label="yyyy年MM月dd日" v-model="date17" :datePickerColumnsType="['day', 'month', 'year']"
      format="yyyy年MM月dd日" placeholder="请选择" @dictChange="dictChange"></dict-date>

    <dict-date label="不配置format" v-model="date18" :datePickerColumnsType="['year']" placeholder="请选择"></dict-date>
    <dict-date label="不配置format" v-model="date19" :datePickerColumnsType="['day', 'year']" :sameInput="false"
      valueFormat="yyyy/MM/dd" @dictChange="dictChange" placeholder="请选择"></dict-date>
    <dict-date label="不配置format" v-model="date20" :datePickerColumnsType="['day', 'month', 'year']" placeholder="请选择"
      @dictChange="dictChange"></dict-date>
  </van-form>
</template>
<style lang="less" scoped>
.dict-date-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>