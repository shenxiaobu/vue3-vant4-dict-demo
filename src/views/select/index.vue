<script setup>
defineOptions({
  name: "DictSelectDemo"
})
import { onMounted, onBeforeUnmount, ref } from 'vue'
const status01 = ref("9")
const status1 = ref('')
const status111 = ref('')
const status2 = ref('2')
const status3 = ref('')
const status4 = ref('')
const status5 = ref('')
const status6 = ref('')
const status7 = ref('')
const status9 = ref('')
const status10 = ref('')
const status11 = ref('')
const status12 = ref('')
const status13 = ref('')
const status14 = ref('')
const status15 = ref('')
const status16 = ref('')
const status17 = ref('')
const status18 = ref('')
const status19 = ref('')

const filterDataFun = (list) => {
  return list.filter((item) => item.value === '54562')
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

const myForm = ref(null)
const handleSubmit = () => {
  myForm.value.validate()
}
</script>
<template>
  <van-form ref="myForm" class="dict-select-demo" label-align="top">
    <div class="title" @click="handleSubmit">默认值</div>
    <dict-select id="text" class="hahah" required defaultVal="defaultVal" inheritClass label="状态" placeholder="请选择状态"
      :rules="[{ required: true, message: '请选择' }]" v-model="status01" dictType="STATUS"></dict-select>
    <div class="title" @click="handleSubmit">普通用法</div>
    <dict-select id="text" class="hahah" required inheritClass label="状态" placeholder="请选择状态"
      :rules="[{ required: true, message: '请选择' }]" v-model="status1" dictType="STATUS"></dict-select>
    <div class="title" @click="handleSubmit">快速搜索</div>
    <dict-select id="text" filterable inheritClass title="搜索" label="状态" placeholder="请选择状态"
      :rules="[{ required: true, message: '请选择' }]" v-model="status111" dictType="STATUS"></dict-select>
    <div class="title">动态赋值</div>
    <dict-select label="状态" placeholder="请选择状态" v-model="status2" dictType="STATUS"></dict-select>
    <div class="title">过滤用法</div>
    <dict-select label="dictType过滤" placeholder="请选择状态" v-model="status3"
      :dictType="{ type: 'STATUS', filters: '1', reverse: true }"></dict-select>
    <dict-select label="filterDataFun过滤" required title="选择状态" placeholder=" 请选择状态" v-model="status4" dictType="STATUS"
      :filterDataFun="filterDataFun"></dict-select>
    <dict-select label="叠加过滤" placeholder="请选择状态" v-model="status5"
      :dictType="{ type: 'STATUS', filters: '1', reverse: true }" :filterDataFun="filterDataFun"></dict-select>
    <div class="title">禁选用法</div>
    <dict-select label="disabledObj禁选" placeholder="请选择状态" v-model="status6" dictType="STATUS"
      :disabledObj="{ disabledValues: '1,2' }"></dict-select>
    <dict-select label="disabledDataFun禁选" placeholder="请选择状态" v-model="status7" dictType="STATUS"
      :disabledDataFun="disabledDataFun"></dict-select>

    <div class="title">自定义选项</div>
    <dict-select label="自定义选项" placeholder="请选择状态" v-model="status9" :data="list" :format="foramt"></dict-select>
    <div class="title">配置keyValue</div>
    <dict-select label="keyValue=false" placeholder="请选择状态" v-model="status10" :data="list" @dictChange="dictChange"
      :format="foramt"></dict-select>
    <dict-select label="keyValue=true" key-value placeholder="请选择状态" v-model="status10" :data="list"
      @dictChange="dictChange" :format="foramt"></dict-select>
    <div class="title">配置清除按钮</div>
    <dict-select label="可清除" clearable placeholder="请选择状态" v-model="status11" :data="list"
      :format="foramt"></dict-select>
    <dict-select label="有值时去除右箭头" clearable :showArrow="false" placeholder="请选择状态" v-model="status12" :data="list"
      :format="foramt"></dict-select>

    <div class="title">属性继承</div>
    <dict-select label="继承field" placeholder="请选择状态" cancel-button-text="关闭" confirm-button-text="选择" title="选择状态"
      required v-model="status13" dictType="STATUS"></dict-select>
    <dict-select label="继承popup" placeholder="请选择状态" cancelButtonText="close" confirmButtonText="select"
      pickerTitle="选择状态" :popup-round="false" v-model="status14" dictType="STATUS"></dict-select>
    <dict-select label="继承picker" placeholder="请选择状态" picker-cancel-button-text="不玩了" picker-confirm-button-text="我选你"
      picker-title="选择状态" picker-visible-option-num="5" v-model="status15" dictType="STATUS"></dict-select>
    <dict-select label="继承picker" placeholder="请选择状态" pickerCancelButtonText="你走开" pickerConfirmButtonText="我就不"
      picker-title="选择状态" v-model="status16" dictType="STATUS"></dict-select>

    <div class="title">插槽继承</div>
    <dict-select label="继承field" placeholder="请选择状态" required v-model="status17" dictType="STATUS">
      <template #left-icon>
        <van-icon name="user-circle-o" />
      </template>
    </dict-select>
    <dict-select label="继承popup" placeholder="请选择状态" :popup-round="false" v-model="status18" dictType="STATUS">
      <template #popup-overlay-content>
        <van-button type="success">遮罩层的内容插槽</van-button>
      </template>
    </dict-select>
    <dict-select label="继承picker" placeholder="请选择状态" picker-visible-option-num="5" v-model="status19"
      dictType="STATUS">
      <template #picker-title>
        <span>选择状态</span>
      </template>
    </dict-select>
  </van-form>
</template>

<style lang="less" scoped>
.dict-select-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>