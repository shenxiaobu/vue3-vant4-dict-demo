<script setup>
defineOptions({
  name: "DictTabsDemo"
})
import { onMounted, onBeforeUnmount, ref } from 'vue'
const status1 = ref('1')
const status2 = ref('2')
const status3 = ref('1')
const status4 = ref('1')
const status5 = ref('1')
const status6 = ref('1')
const status7 = ref('1')
const status8 = ref('1')
const status9 = ref('1')
const status10 = ref('1')
const status11 = ref('1')
const status13 = ref('1')
const status14 = ref(0)
const status17 = ref('2')
const status19 = ref('1')

const filterDataFun = (list) => {
  return list.filter((item) => item.value !== '2')
}

const disabledDataFun = (item) => {
  return item.value === '4'
}

const handleChangeStatus = () => {
  let statusNum = Number(status2.value)
  statusNum++
  if (statusNum > 5) {
    status2.value = "1"
    return
  }
  status2.value = String(statusNum)
}

const list = [
  {
    name: '选项1',
    val: '1',
    noSelect: false
  },
  {
    name: '选项2',
    val: '2',
    noSelect: false
  },
  {
    name: '选项3',
    val: '3',
    noSelect: true
  },
  {
    name: '选项4',
    val: '4',
    noSelect: false
  },
  {
    name: '选项5',
    val: '5',
    noSelect: false
  }
]

const foramt = ref({
  value: 'val',
  label: 'name',
  disabled: 'noSelect'
})

const dictChange = (val) => {
  alert("dictChange返回值为：" + JSON.stringify(val))
}

const tabObj = {
  "1": {
    dot: true
  },
  "2": {
    badge: "99"
  },
  "3": {
    disabled: false,
    titleClass: "baomihua"
  },
  "4": {
    badge: "0",
    showZeroBadge: false
  }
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
  <div class="dict-tabs-demo">
    <div class="title">普通用法</div>
    <dict-tabs v-model:active="status1" class="huhu" dictType="STATUS"></dict-tabs>
    <div class="title">动态赋值</div>
    <dict-tabs v-model:active="status2" dictType="STATUS"></dict-tabs>
    <div class="title">过滤用法</div>
    <dict-tabs label="dictType过滤" v-model:active="status3"
      :dictType="{ type: 'STATUS', filters: '1', reverse: true }"></dict-tabs>
    <dict-tabs label="filterDataFun过滤" v-model:active="status4" dictType="STATUS"
      :filterDataFun="filterDataFun"></dict-tabs>
    <dict-tabs label="叠加过滤" v-model:active="status5" :dictType="{ type: 'STATUS', filters: '1', reverse: true }"
      :filterDataFun="filterDataFun"></dict-tabs>
    <div class="title">禁选用法</div>
    <dict-tabs label="disabledObj禁选" v-model:active="status6" dictType="STATUS"
      :disabledObj="{ disabledValues: '1,2' }"></dict-tabs>
    <dict-tabs label="disabledDataFun禁选" v-model:active="status7" dictType="STATUS"
      :disabledDataFun="disabledDataFun"></dict-tabs>
    <dict-tabs label="叠加禁选" v-model:active="status8" dictType="STATUS" :disabledObj="{ disabledValues: '1,2' }"
      :disabledDataFun="disabledDataFun"></dict-tabs>

    <div class="title">自定义选项</div>
    <dict-tabs key="keyValue1" label="自定义选项" v-model:active="status9" :data="list" :format="foramt"></dict-tabs>
    <div class="title">配置keyValue</div>
    <dict-tabs key="keyValue2" label="keyValue=false" v-model:active="status10" :data="list" @dictChange="dictChange"
      :format="foramt"></dict-tabs>
    <dict-tabs key="keyValue3" label="keyValue=true" key-value v-model:active="status11" :data="list"
      @dictChange="dictChange" :format="foramt"></dict-tabs>

    <div class="title">属性继承</div>
    <dict-tabs label="继承tabs" v-model:active="status13" background="pink" dictType="STATUS"></dict-tabs>
    <dict-tabs label="继承tab" v-model:active="status14" tabTitleClass="xiaobu" :tabObj="tabObj" :tab-dot="true"
      dictType="STATUS"></dict-tabs>

    <div class="title">插槽继承</div>
    <dict-tabs label="继承tabs" v-model:active="status17" dictType="STATUS">
      <template #nav-left>
        <van-icon name="user-circle-o" />
      </template>
    </dict-tabs>
    <dict-tabs label="继承default插槽" v-model:active="status19" dictType="STATUS" :tabObj="tabObj">
      <template #tab-default-1>
        <span>primary内容</span>
      </template>
      <template #tab-default-2>
        <span>success内容</span>
      </template>
      <template #tab-default-3>
        <span>danger内容</span>
      </template>
      <template #tab-default-4>
        <span>warning内容</span>
      </template>
      <template #tab-default-5>
        <span>info内容</span>
      </template>
      <template #tab-default-6>
        <span>default内容</span>
      </template>
    </dict-tabs>
  </div>
</template>

<style lang="less" scoped>
.dict-tabs-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>