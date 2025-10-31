<script setup>
defineOptions({
  name: 'DictTimeRangeDemo'
})
import { ref, onMounted, onBeforeUnmount } from 'vue'
const date1 = ref([])
const date99 = ref(["13:14", "15:20"])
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
const date16 = ref(["1995/01/05 13:14:00", "2025/01/06 20:13:14"])
const date17 = ref([new Date("1995/01/05 13:14:00").getTime(), new Date("2025/01/05 20:13:14").getTime()])
const date18 = ref([new Date("1995/01/05 13:14:00"), new Date("2025/01/05 20:13:14")])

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

  let endDateList = date99.value[1].split(':')
  const endFirst = endDateList[0]
  let endSecond = Number(endDateList[1])
  endSecond++
  if (endSecond > 59) {
    endSecond = 0
  }
  date99.value = [first, endFirst + ":" + String(endSecond).padStart(2, "0")]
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
  <van-form class="dict-time-range-demo" input-align="left" label-align="top">
    <div class="title">普通用法</div>
    <dict-time-range label="发财时间" v-model="date1" placeholder="请选择"></dict-time-range>
    <div class="title">动态赋值</div>
    <dict-time-range label="动态赋值" v-model="date99" placeholder="请选择"></dict-time-range>
    <div class="title">可清除</div>
    <dict-time-range label="发财时间" v-model="date2" clearable placeholder="请选择"></dict-time-range>
    <dict-time-range label="有清除按钮时不展示右边箭头" v-model="date3" clearable :showArrow="false"
      placeholder="请选择"></dict-time-range>
    <div class="title">可选择永久</div>
    <dict-time-range label="展示永久" v-model="date4" showForever placeholder="请选择"></dict-time-range>
    <dict-time-range label="配置永久文字替换" v-model="date5" showForever foreverLabel="长久" :showArrow="false"
      placeholder="请选择"></dict-time-range>
    <dict-time-range label="永久对应的值" v-model="date6" showForever foreverValue="23:59" placeholder="请选择"
      @dictChange="dictChange"></dict-time-range>
    <div class="title">配置间隔符</div>
    <dict-time-range label="时间连接符改为 - " v-model="date7" timeSpacer=" - " placeholder="请选择"></dict-time-range>
    <dict-time-range label="开始时间间隔符改为/" v-model="date8" startTimeSpacer="/" placeholder="请选择"></dict-time-range>
    <dict-time-range label="结束时间间隔符改为/ " v-model="date9" endTimeSpacer="/" placeholder="请选择"></dict-time-range>
    <div class="title">配置自定义format</div>
    <dict-time-range label="开始时间hh - mm" v-model="date10" startTimeFormat="hh - mm" placeholder="请选择"></dict-time-range>
    <dict-time-range label="结束时间hh - mm" v-model="date11" endTimeFormat="hh - mm" placeholder="请选择"></dict-time-range>
    <dict-time-range label="hh-mm" v-model="date12" format="hh-mm,hh-mm" placeholder="请选择"></dict-time-range>

    <div class="title">设置valueFormat</div>
    <dict-time-range label="配置绑定值的格式为标准时间格式" v-model="date13" :sameInput="false" placeholder="请选择"
      @dictChange="dictChange"></dict-time-range>
    <dict-time-range label="配置绑定值的格式为yyyy/MM/dd hh:mm:ss" v-model="date14" :sameInput="false"
      valueFormat="yyyy/MM/dd hh:mm:ss" placeholder="请选择" @dictChange="dictChange"></dict-time-range>
    <dict-time-range label="配置绑定值的格式为时间戳" v-model="date15" :sameInput="false" valueFormat="timestamp" placeholder="请选择"
      @dictChange="dictChange"></dict-time-range>
    <dict-time-range label="配置绑定值的格式为yyyy/MM/dd hh:mm:ss（赋值）" v-model="date16" :start-date-picker-min-date="minDate"
      :sameInput="false" valueFormat="yyyy/MM/dd hh:mm:ss" placeholder="请选择" @dictChange="dictChange"></dict-time-range>
    <dict-time-range label="配置绑定值的格式为时间戳(赋值)" v-model="date17" :start-date-picker-min-date="minDate" :sameInput="false"
      valueFormat="timestamp" placeholder="请选择" @dictChange="dictChange"></dict-time-range>

    <dict-time-range label="配置绑定值的格式为标准时间格式(赋值)" v-model="date18" :start-date-picker-min-date="minDate"
      :sameInput="false" placeholder="请选择" @dictChange="dictChange"></dict-time-range>

    <div class="title">TimePickerColumnsType</div>
    <dict-time-range label="hh时" v-model="date19" :startTimePickerColumnsType="['hour']" startTimeFormat="hh时"
      :endTimePickerColumnsType="['hour']" endTimeFormat="hh时" placeholder="请选择"></dict-time-range>
    <dict-time-range label="hh时mm分" v-model="date20" :startTimePickerColumnsType="['minute', 'hour']"
      startTimeFormat="hh时mm分" :endTimePickerColumnsType="['minute', 'hour']" endTimeFormat="hh时mm分" placeholder="请选择"
      @dictChange="dictChange"></dict-time-range>
    <dict-time-range label="hh时mm分ss秒" v-model="date21" :startTimePickerColumnsType="['second', 'minute', 'hour']"
      startTimeFormat="hh时mm分ss秒" :endTimePickerColumnsType="['second', 'minute', 'hour']" endTimeFormat="hh时mm分ss秒"
      placeholder="请选择" @dictChange="dictChange"></dict-time-range>

    <dict-time-range label="不配置TimeFormat" v-model="date22" :startTimePickerColumnsType="['hour']"
      :endTimePickerColumnsType="['hour']" :sameInput="false" valueFormat="yyyy/MM/dd hh:mm:ss" @dictChange="dictChange"
      placeholder="请选择"></dict-time-range>
    <dict-time-range label="不配置TimeFormat" v-model="date23" :sameInput="false" valueFormat="yyyy/MM/dd hh:mm:ss"
      @dictChange="dictChange" :startTimePickerColumnsType="['minute', 'hour']"
      :endTimePickerColumnsType="['minute', 'hour']" placeholder="请选择"></dict-time-range>
    <dict-time-range label="不配置TimeFormat" v-model="date24" :sameInput="false" valueFormat="yyyy/MM/dd hh:mm:ss"
      :startTimePickerColumnsType="['second', 'minute', 'hour']"
      :endTimePickerColumnsType="['second', 'minute', 'hour']" placeholder="请选择"
      @dictChange="dictChange"></dict-time-range>
  </van-form>
</template>

<style lang="less" scoped>
.dict-time-range-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>