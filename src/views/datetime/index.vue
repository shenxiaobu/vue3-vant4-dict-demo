<script setup>
defineOptions({
  name: 'DictDatetimeDemo'
})

import { onMounted, ref, onBeforeUnmount } from 'vue'
const date22 = ref('2024-01-27 13:14')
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
const date12 = ref('2024/05/20 13:14')
const date13 = ref(new Date("2025/05/20 13:14").getTime())
const date14 = ref(new Date("2026/05/20 13:14"))
const date15 = ref()
const date16 = ref()
const date17 = ref("2023年09月 13时14分")
const date18 = ref()
const date19 = ref()
const date20 = ref()
const dictChange = (value) => {
  alert('dictChange：' + value)
}

const handleChangeStatus = () => {
  const dateList = date22.value.split(':')
  const first = dateList[0]
  let second = Number(dateList[1])
  second++
  if (second > 59) {
    second = 0
  }
  date22.value = first + ':' + String(second).padStart(2, "0")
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
    <dict-datetime label="发财日期" v-model="date1" placeholder="请选择"></dict-datetime>
    <div class="title">动态赋值</div>
    <dict-datetime label="动态赋值" v-model="date22" placeholder="请选择"></dict-datetime>
    <div class="title">可清除</div>
    <dict-datetime label="发财日期" v-model="date2" clearable placeholder="请选择"></dict-datetime>
    <dict-datetime label="有清除按钮时不展示右边箭头" v-model="date3" clearable :showArrow="false" placeholder="请选择"></dict-datetime>
    <div class="title">可选择永久</div>
    <dict-datetime label="展示永久" v-model="date4" showForever clearable placeholder="请选择"></dict-datetime>
    <dict-datetime label="配置永久文字替换" v-model="date5" clearable showForever foreverLabel="长久" :showArrow="false"
      placeholder="请选择"></dict-datetime>
    <dict-datetime label="永久对应的值" v-model="date6" clearable showForever foreverValue="2099-12-31" placeholder="请选择"
      @dictChange="dictChange"></dict-datetime>
    <div class="title">配置间隔符</div>
    <dict-datetime label="间隔符改为/和-" v-model="date7" clearable dateSpacer="/" timeSpacer="-"
      placeholder="请选择"></dict-datetime>
    <div class="title">配置自定义format</div>
    <dict-datetime label="yyyy:MM:dd hh-dd" v-model="date8" date-format="yyyy:MM:dd" time-format="hh-dd"
      placeholder="请选择"></dict-datetime>

    <div class="title">设置valueFormat</div>
    <dict-datetime label="配置绑定值的格式为标准时间格式" v-model="date9" :sameInput="false" placeholder="请选择"
      @dictChange="dictChange"></dict-datetime>
    <dict-datetime label="配置绑定值的格式为yyyy/MM/dd hh:mm" v-model="date10" :sameInput="false" valueFormat="yyyy/MM/dd hh:mm"
      placeholder="请选择" @dictChange="dictChange"></dict-datetime>
    <dict-datetime label="配置绑定值的格式为时间戳" v-model="date11" :sameInput="false" valueFormat="timestamp" placeholder="请选择"
      @dictChange="dictChange"></dict-datetime>
    <dict-datetime label="配置绑定值的格式为yyyy/MM/dd hh:mm（赋值）" v-model="date12" :sameInput="false"
      valueFormat="yyyy/MM/dd hh:mm" placeholder="请选择" @dictChange="dictChange"></dict-datetime>
    <dict-datetime label="配置绑定值的格式为时间戳(赋值)" v-model="date13" :sameInput="false" valueFormat="timestamp"
      placeholder="请选择" @dictChange="dictChange"></dict-datetime>

    <dict-datetime label="配置绑定值的格式为标准时间格式(赋值)" v-model="date14" :sameInput="false" placeholder="请选择"
      @dictChange="dictChange"></dict-datetime>

    <div class="title">ColumnsType</div>
    <dict-datetime label="yyyy年 hh时" v-model="date15" :datePickerColumnsType="['year']"
      :timePickerColumnsType="['hour']" dateFormat="yyyy年" timeFormat="hh时" placeholder="请选择"></dict-datetime>
    <dict-datetime label="yyyy年MM月 hh时mm分" v-model="date16" :datePickerColumnsType="['month', 'year']"
      :timePickerColumnsType="['minute', 'hour']" dateFormat="yyyy年MM月" timeFormat="hh时mm分" placeholder="请选择"
      @dictChange="dictChange"></dict-datetime>
    <dict-datetime label="yyyy年MM月dd日 hh时mm分ss秒" v-model="date17" :datePickerColumnsType="['day', 'month', 'year']"
      :timePickerColumnsType="['second', 'minute', 'hour']" dateFormat="yyyy年MM月dd日" timeFormat="hh时mm分ss秒"
      placeholder="请选择" @dictChange="dictChange"></dict-datetime>

    <dict-datetime label="yyyy年 hh时" v-model="date15" :datePickerColumnsType="['year']"
      :timePickerColumnsType="['hour']" format="yyyy年,hh时" placeholder="请选择"></dict-datetime>
    <dict-datetime label="yyyy年MM月 hh时mm分" v-model="date16" :datePickerColumnsType="['month', 'year']"
      :timePickerColumnsType="['minute', 'hour']" format="yyyy年MM月,hh时mm分" placeholder="请选择"
      @dictChange="dictChange"></dict-datetime>
    <dict-datetime label="yyyy年MM月dd日 hh时mm分ss秒" v-model="date17" :datePickerColumnsType="['day', 'month', 'year']"
      :timePickerColumnsType="['second', 'minute', 'hour']" format="yyyy年MM月dd日,hh时mm分ss秒" placeholder="请选择"
      @dictChange="dictChange"></dict-datetime>

    <dict-datetime label="不配置format" v-model="date18" :datePickerColumnsType="['year']"
      :timePickerColumnsType="['hour']" placeholder="请选择"></dict-datetime>
    <dict-datetime label="不配置format" v-model="date19" :datePickerColumnsType="['month', 'year']"
      :timePickerColumnsType="['minute', 'hour']" placeholder="请选择"></dict-datetime>
    <dict-datetime label="不配置format" v-model="date20" :datePickerColumnsType="['day', 'month', 'year']"
      :timePickerColumnsType="['second', 'minute', 'hour']" placeholder="请选择" @dictChange="dictChange"></dict-datetime>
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