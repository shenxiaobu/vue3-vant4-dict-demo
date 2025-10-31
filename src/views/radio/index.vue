<script setup>
defineOptions({
  name: "DictRadioDemo"
})
import { onMounted, onBeforeUnmount, ref } from 'vue'
const status1 = ref('')
const status2 = ref('2')
const status3 = ref('')
const status4 = ref('')
const status5 = ref('')
const status6 = ref('')
const status7 = ref('')
const status9 = ref('')
const status10 = ref('')
const status11 = ref('')
const status13 = ref('')
const status14 = ref('')
const status15 = ref('')
const status17 = ref('')
const status18 = ref('')

const filterDataFun = (list) => {
  return list.filter((item) => item.value !== '2')
}

const disabledDataFun = (item) => {
  return item.value === '4'
}

const handleChangeStatus = () => {
  let statusNum = Number(status2.value)
  statusNum++
  if (statusNum > 6) {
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
  <van-form class="dict-radio-demo" input-align="left" label-align="top">
    <div class="title">普通用法</div>
    <dict-radio label="状态" v-model="status1" dictType="STATUS"></dict-radio>
    <div class="title">动态赋值</div>
    <dict-radio label="状态" v-model="status2" dictType="STATUS"></dict-radio>
    <div class="title">过滤用法</div>
    <dict-radio label="dictType过滤" v-model="status3"
      :dictType="{ type: 'STATUS', filters: '1', reverse: true }"></dict-radio>
    <dict-radio label="filterDataFun过滤" v-model="status4" dictType="STATUS" :filterDataFun="filterDataFun"></dict-radio>
    <dict-radio label="叠加过滤" v-model="status5" :dictType="{ type: 'STATUS', filters: '1', reverse: true }"
      :filterDataFun="filterDataFun"></dict-radio>
    <div class="title">禁选用法</div>
    <dict-radio label="disabledObj禁选" v-model="status6" dictType="STATUS"
      :disabledObj="{ disabledValues: '1,2' }"></dict-radio>
    <dict-radio label="disabledDataFun禁选" v-model="status7" dictType="STATUS"
      :disabledDataFun="disabledDataFun"></dict-radio>

    <div class="title">自定义选项</div>
    <dict-radio label="自定义选项" v-model="status9" :data="list" :format="foramt"></dict-radio>
    <div class="title">配置keyValue</div>
    <dict-radio label="keyValue=false" v-model="status10" :data="list" @dictChange="dictChange"
      :format="foramt"></dict-radio>
    <dict-radio label="keyValue=true" key-value v-model="status11" :data="list" @dictChange="dictChange"
      :format="foramt"></dict-radio>

    <div class="title">属性继承</div>
    <dict-radio label="继承field" required v-model="status13" dictType="STATUS"></dict-radio>
    <dict-radio label="继承radio-group" radio-group-shape="square" v-model="status14" dictType="STATUS"></dict-radio>
    <dict-radio label="继承radio" radio-label-position="left" v-model="status15" dictType="STATUS"></dict-radio>

    <div class="title">插槽继承</div>
    <dict-radio label="继承field" required v-model="status17" dictType="STATUS">
      <template #left-icon>
        <van-icon name="user-circle-o" />
      </template>
    </dict-radio>
    <dict-radio label="继承radio" :popup-round="false" v-model="status18" dictType="STATUS">
      <template #radio-icon="{ checked, disabled }">
        <van-icon v-if="!!disabled" name="info" style="color: red;" />
        <van-icon v-else-if="checked" name="passed" style="color: orange;" />
        <van-icon v-else name="question" style="color: yellowgreen;" />
      </template>
    </dict-radio>
  </van-form>
</template>

<style lang="less" scoped>
.dict-radio-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>