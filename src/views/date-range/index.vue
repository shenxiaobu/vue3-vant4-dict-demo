<script setup>
defineOptions({
  name: 'DictDateRangeDemo'
})
import { ref, onMounted, onBeforeUnmount } from 'vue'
const date1 = ref([])
const date99 = ref(["2021-01-01", "2025-01-01"])
const date2 = ref([])
const date3 = ref([])
const date4 = ref([])
const date5 = ref([])
const date6 = ref([])
const date7 = ref([])
const date8 = ref([])
const date9 = ref([])
const date10 = ref([])
const date11 = ref([])
const date12 = ref([])
const date13 = ref([])
const date14 = ref([])
const date15 = ref([])
const date16 = ref(["1995/01/05", "2025/01/05"])
const date17 = ref([new Date("1995/01/05").getTime(), new Date("2025/01/05").getTime()])
const date18 = ref([new Date("1995/01/05"), new Date("2025/01/05")])

const date19 = ref([])
const date20 = ref([])
const date21 = ref([])

const date22 = ref([])
const date23 = ref([])
const date24 = ref([])

const minDate = new Date("1990/01/01")
const dictChange = (value) => {
  alert('dictChange：' + value)
}

const handleChangeStatus = () => {
  const first = date99.value[0]

  let endDateList = date99.value[1].split('-')
  const endFirst = endDateList[0]
  const endSecond = endDateList[1]
  let endSThree = Number(endDateList[2])
  endSThree++
  if (endSThree > 28) {
    endSThree = 1
  }
  date99.value = [first, endFirst + "-" + endSecond + "-" + String(endSThree).padStart(2, "0")]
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
  <van-form class="dict-date-range-demo" input-align="left" label-align="top">
    <div class="title">普通用法</div>
    <dict-date-range label="发财日期" v-model="date1" placeholder="请选择"></dict-date-range>
    <div class="title">动态赋值</div>
    <dict-date-range label="动态赋值" v-model="date99" placeholder="请选择"></dict-date-range>
    <div class="title">可清除</div>
    <dict-date-range label="发财日期" v-model="date2" clearable placeholder="请选择"></dict-date-range>
    <dict-date-range label="有清除按钮时不展示右边箭头" v-model="date3" clearable :showArrow="false"
      placeholder="请选择"></dict-date-range>
    <div class="title">可选择永久</div>
    <dict-date-range label="展示永久" v-model="date4" showForever placeholder="请选择"></dict-date-range>
    <dict-date-range label="配置永久文字替换" v-model="date5" showForever foreverLabel="长久" :showArrow="false"
      placeholder="请选择"></dict-date-range>
    <dict-date-range label="永久对应的值" v-model="date6" showForever foreverValue="2099-12-31" placeholder="请选择"
      @dictChange="dictChange"></dict-date-range>
    <div class="title">配置间隔符</div>
    <dict-date-range label="日期连接符改为 - " v-model="date7" dateSpacer=" - " placeholder="请选择"></dict-date-range>
    <dict-date-range label="开始日期间隔符改为/" v-model="date8" startDateSpacer="/" placeholder="请选择"></dict-date-range>
    <dict-date-range label="结束日期间隔符改为/ " v-model="date9" endDateSpacer="/" placeholder="请选择"></dict-date-range>
    <div class="title">配置自定义format</div>
    <dict-date-range label="开始日期yyyy : MM : dd" v-model="date10" startDateFormat="yyyy : MM : dd"
      placeholder="请选择"></dict-date-range>
    <dict-date-range label="结束日期yyyy : MM : dd" v-model="date11" endDateFormat="yyyy : MM : dd"
      placeholder="请选择"></dict-date-range>
    <dict-date-range label="yyyy/MM/dd" v-model="date12" format="yyyy/MM/dd,yyyy/MM/dd"
      placeholder="请选择"></dict-date-range>

    <div class="title">设置valueFormat</div>
    <dict-date-range label="配置绑定值的格式为标准时间格式" v-model="date13" :sameInput="false" placeholder="请选择"
      @dictChange="dictChange"></dict-date-range>
    <dict-date-range label="配置绑定值的格式为yyyy/MM/dd" v-model="date14" :sameInput="false" valueFormat="yyyy/MM/dd"
      placeholder="请选择" @dictChange="dictChange"></dict-date-range>
    <dict-date-range label="配置绑定值的格式为时间戳" v-model="date15" :sameInput="false" valueFormat="timestamp" placeholder="请选择"
      @dictChange="dictChange"></dict-date-range>
    <dict-date-range label="配置绑定值的格式为yyyy/MM/dd（赋值）" v-model="date16" :start-date-picker-min-date="minDate"
      :sameInput="false" valueFormat="yyyy/MM/dd" placeholder="请选择" @dictChange="dictChange"></dict-date-range>
    <dict-date-range label="配置绑定值的格式为时间戳(赋值)" v-model="date17" :start-date-picker-min-date="minDate" :sameInput="false"
      valueFormat="timestamp" placeholder="请选择" @dictChange="dictChange"></dict-date-range>

    <dict-date-range label="配置绑定值的格式为标准时间格式(赋值)" v-model="date18" :start-date-picker-min-date="minDate"
      :sameInput="false" placeholder="请选择" @dictChange="dictChange"></dict-date-range>

    <div class="title">DatePickerColumnsType</div>
    <dict-date-range label="yyyy年" v-model="date19" :startDatePickerColumnsType="['year']" startDateFormat="yyyy年"
      :endDatePickerColumnsType="['year']" endDateFormat="yyyy年" placeholder="请选择"></dict-date-range>
    <dict-date-range label="yyyy年MM月" v-model="date20" :startDatePickerColumnsType="['month', 'year']"
      startDateFormat="yyyy年MM月" :endDatePickerColumnsType="['month', 'year']" endDateFormat="yyyy年MM月"
      placeholder="请选择" @dictChange="dictChange"></dict-date-range>
    <dict-date-range label="yyyy年MM月dd日" v-model="date21" :startDatePickerColumnsType="['day', 'month', 'year']"
      startDateFormat="yyyy年MM月dd日" :endDatePickerColumnsType="['day', 'month', 'year']" endDateFormat="yyyy年MM月dd日"
      placeholder="请选择" @dictChange="dictChange"></dict-date-range>

    <dict-date-range label="不配置DateFormat" v-model="date22" :startDatePickerColumnsType="['year']"
      :endDatePickerColumnsType="['year']" :sameInput="false" valueFormat="yyyy/MM/dd" @dictChange="dictChange"
      placeholder="请选择"></dict-date-range>
    <dict-date-range label="不配置DateFormat" v-model="date23" :sameInput="false" valueFormat="yyyy/MM/dd"
      @dictChange="dictChange" :startDatePickerColumnsType="['month', 'year']"
      :endDatePickerColumnsType="['month', 'year']" placeholder="请选择"></dict-date-range>
    <dict-date-range label="不配置DateFormat" v-model="date24" :sameInput="false" valueFormat="yyyy/MM/dd"
      :startDatePickerColumnsType="['day', 'month', 'year']" :endDatePickerColumnsType="['day', 'month', 'year']"
      placeholder="请选择" @dictChange="dictChange"></dict-date-range>
  </van-form>
</template>

<style lang="less" scoped>
.dict-date-range-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>