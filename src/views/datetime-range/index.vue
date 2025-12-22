<script setup>
defineOptions({
  name: 'DictDatetimeRangeDemo'
})

import { ref, onMounted, onBeforeUnmount } from "vue"

const datetimeRange1 = ref([])
const datetimeRange2 = ref([])
const datetimeRange3 = ref([])
const datetimeRange4 = ref([])
const datetimeRange5 = ref([])
const datetimeRange6 = ref([])
const datetimeRange7 = ref([])
const datetimeRange8 = ref([])

const minDate = new Date("1995-01-05")

const maxDate = new Date("2005-01-05")
const handleDictChange = (val) => {
  console.log("🚀 ~ handleDictChange ~ val:", val)
}

const handleChangeStatus = () => {
  datetimeRange5.value = [new Date(), new Date()]
}

let timer = null
onMounted(() => {
  timer = window.setInterval(() => {
    handleChangeStatus()
  }, 1000)
})

onBeforeUnmount(() => {
  if (timer) {
    window.clearInterval(timer)
  }
})
</script>

<template>
  <van-form class="dict-datetime-range-demo" input-align="left" label-align="top">
    <div class="title">普通用法</div>
    <dict-datetime-range v-model="datetimeRange1" placeholder="请选择" clearable :isShowLabelPlaceholder="true"
      @dictChange="handleDictChange"></dict-datetime-range>
    <div class="title">配置labels</div>
    <dict-datetime-range v-model="datetimeRange2" labels="开始日期,结束日期" placeholder="请选择" clearable
      :isShowLabelPlaceholder="true" @dictChange="handleDictChange"></dict-datetime-range>
    <div class="title">配置timePickerColumnsType</div>
    <dict-datetime-range v-model="datetimeRange4" placeholder="请选择"
      :timePickerColumnsType="['hour', 'minute', 'second']" clearable
      @dictChange="handleDictChange"></dict-datetime-range>
    <div class="title">动态赋值</div>
    <dict-datetime-range v-model="datetimeRange5" :timePickerColumnsType="['hour', 'minute', 'second']"
      placeholder="请选择" clearable :isShowLabelPlaceholder="false" @dictChange="handleDictChange"></dict-datetime-range>
    <div class="title">设置valueFormat</div>
    <dict-datetime-range v-model="datetimeRange3" :timePickerColumnsType="['hour', 'minute', 'second']"
      value-format="yyyy-MM-dd hh:mm:ss" placeholder="请选择" clearable :isShowLabelPlaceholder="false"
      @dictChange="handleDictChange"></dict-datetime-range>

    <div class="title">设置minDate和maxDate</div>
    <dict-datetime-range v-model="datetimeRange6" :timePickerColumnsType="['hour', 'minute', 'second']"
      value-format="yyyy-MM-dd hh:mm:ss" :minDate="minDate" :maxDate="maxDate" placeholder="请选择" clearable
      :isShowLabelPlaceholder="false" @dictChange="handleDictChange"></dict-datetime-range>

    <div class="title">设置永久</div>
    <dict-datetime-range v-model="datetimeRange7" :showForever="true" :maxDateWithForeverValue="true"
      :timePickerColumnsType="['hour', 'minute', 'second']" value-format="yyyy-MM-dd hh:mm:ss" :minDate="minDate"
      :maxDate="maxDate" placeholder="请选择" clearable :isShowLabelPlaceholder="false"
      @dictChange="handleDictChange"></dict-datetime-range>

    <div class="title">设置永久开始日期最大选项跟随永久值</div>
    <dict-datetime-range v-model="datetimeRange8" :showForever="true" :maxDateWithForeverValue="true"
      :timePickerColumnsType="['hour', 'minute', 'second']" foreverValue="2099-12-31 23:59:59"
      value-format="yyyy-MM-dd hh:mm:ss" :minDate="minDate" :maxDate="maxDate" placeholder="请选择" clearable
      :isShowLabelPlaceholder="false" @dictChange="handleDictChange"></dict-datetime-range>
  </van-form>
</template>
<style lang="less" scoped>
.dict-datetime-range-demo {
  .title {
    margin: 0 12px;
    margin-top: 12px;
  }
}
</style>