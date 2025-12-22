<script setup>
defineOptions({
  name: "DictMultipleSelectDemo"
})
import { onMounted, onBeforeUnmount, ref } from 'vue'
const status1 = ref([])
const status111 = ref([])
const status2 = ref(['2'])
const status3 = ref([])
const status4 = ref([])
const status5 = ref([])
const status6 = ref([])
const status7 = ref([])
const status9 = ref([])
const status10 = ref([])
const status11 = ref([])
const status12 = ref([])
const status13 = ref([])
const status14 = ref([])
const status15 = ref([])
const status16 = ref([])
const status17 = ref([])
const status18 = ref([])
const status19 = ref([])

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
    status2.value = ["1"]
    return
  }
  status2.value = [String(statusNum)]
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
  // console.log("🚀 ~ dictChange ~ val:", val)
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
  <van-form class="dict-multiple-select-demo" input-align="left" label-align="top">
    <div class="title">普通用法</div>
    <dict-multiple-select label="状态" placeholder="请选择状态" v-model="status1" dictType="STATUS"></dict-multiple-select>
    <div class="title">快速搜索</div>
    <dict-multiple-select label="状态" filterable placeholder="请选择状态" v-model="status111"
      dictType="STATUS"></dict-multiple-select>
    <div class="title">动态赋值</div>
    <dict-multiple-select label="状态" placeholder="请选择状态" v-model="status2" dictType="STATUS"></dict-multiple-select>
    <div class="title">过滤用法</div>
    <dict-multiple-select label="dictType过滤" placeholder="请选择状态" v-model="status3"
      :dictType="{ type: 'STATUS', filters: '1', reverse: true }"></dict-multiple-select>
    <dict-multiple-select label="filterDataFun过滤" placeholder="请选择状态" v-model="status4" dictType="STATUS"
      :filterDataFun="filterDataFun"></dict-multiple-select>
    <dict-multiple-select label="叠加过滤" placeholder="请选择状态" v-model="status5"
      :dictType="{ type: 'STATUS', filters: '1', reverse: true }" :filterDataFun="filterDataFun"></dict-multiple-select>
    <div class="title">禁选用法</div>
    <dict-multiple-select label="disabledObj禁选" placeholder="请选择状态" v-model="status6" dictType="STATUS"
      :disabledObj="{ disabledValues: '1,2' }"></dict-multiple-select>
    <dict-multiple-select label="disabledDataFun禁选" placeholder="请选择状态" v-model="status7" dictType="STATUS"
      :disabledDataFun="disabledDataFun"></dict-multiple-select>

    <div class="title">自定义选项</div>
    <dict-multiple-select label="自定义选项" placeholder="请选择状态" v-model="status9" :data="list"
      :format="foramt"></dict-multiple-select>
    <div class="title">配置keyValue</div>
    <dict-multiple-select label="keyValue=false" clearable placeholder="请选择状态" v-model="status10" :data="list"
      @dictChange="dictChange" :format="foramt"></dict-multiple-select>
    <dict-multiple-select label="keyValue=true" clearable key-value placeholder="请选择状态" v-model="status10" :data="list"
      @dictChange="dictChange" :format="foramt"></dict-multiple-select>
    <div class="title">配置清除按钮</div>
    <dict-multiple-select label="可清除" clearable placeholder="请选择状态" v-model="status11" :data="list"
      :format="foramt"></dict-multiple-select>
    <dict-multiple-select label="有值时去除右箭头" clearable :showArrow="false" placeholder="请选择状态" v-model="status12"
      :data="list" :format="foramt"></dict-multiple-select>

    <div class="title">属性继承</div>
    <dict-multiple-select label="继承field" placeholder="请选择状态" cancel-button-text="关闭" confirm-button-text="选择"
      title="选择状态" required v-model="status13" dictType="STATUS"></dict-multiple-select>
    <dict-multiple-select label="继承popup" placeholder="请选择状态" cancelButtonText="close" confirmButtonText="select"
      popupTitle="选择状态" :popup-round="false" v-model="status14" dictType="STATUS"></dict-multiple-select>
    <dict-multiple-select label="继承checkbox-group" placeholder="请选择状态" checkbox-group-max="2"
      popup-cancel-button-text="不玩了" popup-confirm-button-text="我选你" popup-title="选择状态" v-model="status15"
      dictType="STATUS"></dict-multiple-select>
    <dict-multiple-select label="继承checkbox" placeholder="请选择状态" checkbox-shape="square" popupCancelButtonText="你走开"
      popupConfirmButtonText="我就不" popup-title="选择状态" v-model="status16" dictType="STATUS"></dict-multiple-select>
    <dict-multiple-select label="继承cell-group" cell-group-title="分组标题" placeholder="请选择状态" v-model="status16"
      dictType="STATUS"></dict-multiple-select>
    <dict-multiple-select label="继承cell" placeholder="请选择状态" cell-label="选项下方的描述信息" v-model="status16"
      dictType="STATUS"></dict-multiple-select>

    <div class="title">插槽继承</div>
    <dict-multiple-select label="继承field" placeholder="请选择状态" required v-model="status17" dictType="STATUS">
      <template #left-icon>
        <van-icon name="user-circle-o" />
      </template>
    </dict-multiple-select>
    <dict-multiple-select label="继承popup" placeholder="请选择状态" v-model="status18" dictType="STATUS">
      <template #popup-overlay-content>
        <van-button type="success">遮罩层的内容插槽</van-button>
      </template>
    </dict-multiple-select>
    <dict-multiple-select label="继承Checkbox" placeholder="请选择状态" v-model="status19" dictType="STATUS">
      <template #checkbox-icon="{ checked, disabled }">
        <van-icon v-if="!!disabled" name="info" style="color: red;" />
        <van-icon v-else-if="checked" name="passed" style="color: orange;" />
        <van-icon v-else name="question" style="color: yellowgreen;" />
      </template>
    </dict-multiple-select>
    <dict-multiple-select label="继承cell-group" placeholder="请选择状态" v-model="status19" dictType="STATUS">
      <template #cell-group-title>
        <van-tag type="success">自定义分组标题</van-tag>
      </template>
    </dict-multiple-select>
    <dict-multiple-select label="继承cell" placeholder="请选择状态" v-model="status19" dictType="STATUS">
      <template #cell-label>
        <van-tag type="warning">自定义标题下方的描述信息</van-tag>
      </template>
    </dict-multiple-select>
  </van-form>
</template>

<style lang="less" scoped>
.dict-multiple-select-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>