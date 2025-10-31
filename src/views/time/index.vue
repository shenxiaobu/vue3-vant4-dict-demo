<script setup>
defineOptions({
  name: 'DictTimeDemo'
})

import { onMounted, ref, onBeforeUnmount } from 'vue'
const time22 = ref('13:14')
const time1 = ref('')
const time2 = ref('')
const time3 = ref('')
const time4 = ref('')
const time5 = ref('')
const time6 = ref('')
const time7 = ref('')
const time8 = ref('')
const time9 = ref('')
const time10 = ref('')
const time11 = ref('')
const time12 = ref('2024/05/20 13:14')
const time13 = ref(new Date("2025/05/20 13:14").getTime())
const time14 = ref(new Date("2026/05/20 13:14"))
const time15 = ref()
const time16 = ref()
const time17 = ref("13时14分52秒")
const time18 = ref()
const time19 = ref()
const time20 = ref()
const dictChange = (value) => {
  alert('dictChange：' + value)
}

const handleChangeStatus = () => {
  const dateList = time22.value.split(':')
  const hour = dateList[0]
  let min = Number(dateList[1])
  min++
  if (min > 59) {
    min = 0
  }
  time22.value = hour + ':' + String(min).padStart(2, "0")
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
    <dict-time label="起床时间" v-model="time1" placeholder="请选择"></dict-time>
    <div class="title">动态赋值</div>
    <dict-time label="动态赋值" v-model="time22" placeholder="请选择"></dict-time>
    <div class="title">可清除</div>
    <dict-time label="起床时间" v-model="time2" clearable placeholder="请选择"></dict-time>
    <dict-time label="有清除按钮时不展示右边箭头" v-model="time3" clearable :showArrow="false" placeholder="请选择"></dict-time>
    <div class="title">可选择永久</div>
    <dict-time label="展示永久" v-model="time4" showForever placeholder="请选择"></dict-time>
    <dict-time label="配置永久文字替换" v-model="time5" showForever foreverLabel="长久" :showArrow="false"
      placeholder="请选择"></dict-time>
    <dict-time label="永久对应的值" v-model="time6" showForever foreverValue="23:59" placeholder="请选择"
      @dictChange="dictChange"></dict-time>
    <div class="title">配置间隔符</div>
    <dict-time label="间隔符改为 -" v-model="time7" spacer="-" placeholder="请选择"></dict-time>
    <div class="title">配置自定义format</div>
    <dict-time label="hh时mm分" v-model="time8" format="hh时mm分" placeholder="请选择"></dict-time>

    <div class="title">设置valueFormat</div>
    <dict-time label="配置绑定值的格式为标准时间格式" v-model="time9" :sameInput="false" placeholder="请选择"
      @dictChange="dictChange"></dict-time>
    <dict-time label="配置绑定值的格式为yyyy-MM-dd hh:mm" v-model="time10" :sameInput="false" valueFormat="yyyy-MM-dd hh:mm"
      placeholder="请选择" @dictChange="dictChange"></dict-time>
    <dict-time label="配置绑定值的格式为时间戳" v-model="time11" :sameInput="false" valueFormat="timestamp" placeholder="请选择"
      @dictChange="dictChange"></dict-time>
    <dict-time label="配置绑定值的格式为yyyy-MM-dd hh:mm（赋值）" v-model="time12" :sameInput="false" valueFormat="yyyy-MM-dd hh:mm"
      placeholder="请选择" @dictChange="dictChange"></dict-time>
    <dict-time label="配置绑定值的格式为时间戳(赋值)" v-model="time13" :sameInput="false" valueFormat="timestamp" placeholder="请选择"
      @dictChange="dictChange"></dict-time>

    <dict-time label="配置绑定值的格式为标准时间格式(赋值)" v-model="time14" :sameInput="false" placeholder="请选择"
      @dictChange="dictChange"></dict-time>

    <div class="title">timePickerColumnsType</div>
    <dict-time label="hh时" v-model="time15" :timePickerColumnsType="['hour']" format="hh时"
      placeholder="请选择"></dict-time>
    <dict-time label="hh时mm分" v-model="time16" :timePickerColumnsType="['minute', 'hour']" format="hh时mm分"
      placeholder="请选择" @dictChange="dictChange"></dict-time>
    <dict-time label="hh时mm分ss秒" v-model="time17" :timePickerColumnsType="['second', 'minute', 'hour']"
      format="hh时mm分ss秒" placeholder="请选择" @dictChange="dictChange"></dict-time>

    <dict-time label="不配置format" v-model="time18" :timePickerColumnsType="['hour']" placeholder="请选择"></dict-time>
    <dict-time label="不配置format" v-model="time19" :timePickerColumnsType="['minute', 'hour']"
      placeholder="请选择"></dict-time>
    <dict-time label="不配置format" v-model="time20" :timePickerColumnsType="['second', 'minute', 'hour']"
      placeholder="请选择" @dictChange="dictChange"></dict-time>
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