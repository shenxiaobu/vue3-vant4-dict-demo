<script setup>
defineOptions({
  name: "DictDropdownItemDemo"
})
import { ref, } from 'vue'
const status1 = ref('1')
const sex1 = ref('1')

const status2 = ref('1')
const sex2 = ref('1')

const status3 = ref('1')
const sex3 = ref('1')

const status4 = ref('1')
const sex4 = ref('1')

const status5 = ref('1')
const sex5 = ref('1')

const status6 = ref('1')
const sex6 = ref('1')
const filterDataFun = (list) => {
  return list.filter((item) => item.value !== '3')
}

const dictChange = (val) => {
  alert("dictChange返回值为：" + JSON.stringify(val))
}

const statusList = [
  {
    label: '选项1',
    value: '1',
  },
  {
    label: '选项2',
    value: '2',
  },
  {
    label: '选项3',
    value: '3',
  },
  {
    label: '选项4',
    value: '4',
  },
  {
    label: '选项5',
    value: '5',
  }
]

const sexList = [
  {
    text: '男',
    val: '1',
  },
  {
    text: '女',
    val: '2',
  },
]

const format = {
  label: 'text',
  value: 'val',
}

const disabledDataFun = (item) => {
  return item.value === '4'
}

</script>
<template>
  <div class="dict-dropdown-item-demo">
    <div class="title">普通用法</div>
    <van-dropdown-menu>
      <dict-dropdown-item v-model="status1" dictType="STATUS" />
      <dict-dropdown-item v-model="sex1" dictType="SEX" />
    </van-dropdown-menu>
    <div class="title">过滤用法</div>
    <van-dropdown-menu>
      <dict-dropdown-item v-model="status2" :dictType="{ type: 'STATUS', filters: '3', reverse: true }" />
      <dict-dropdown-item v-model="sex2" dictType="SEX" :filterDataFun="filterDataFun" />
    </van-dropdown-menu>

    <div class="title">禁选用法</div>
    <van-dropdown-menu>
      <dict-dropdown-item v-model="sex6" dictType="STATUS" :disabledDataFun="disabledDataFun" />
      <dict-dropdown-item v-model="status6" dictType="SEX" :disabledObj="{ disabledValues: '2' }" />
    </van-dropdown-menu>

    <div class="title">keyValue用法</div>
    <van-dropdown-menu>
      <dict-dropdown-item v-model="status3" :keyValue="false" @dictChange="dictChange"
        :dictType="{ type: 'STATUS', filters: '3', reverse: true }" />
      <dict-dropdown-item v-model="sex3" :keyValue="true" @dictChange="dictChange" dictType="SEX"
        :filterDataFun="filterDataFun" />
    </van-dropdown-menu>

    <div class="title">自定义选项数据</div>
    <van-dropdown-menu>
      <dict-dropdown-item v-model="status4" :data="statusList" />
      <dict-dropdown-item v-model="sex4" :data="sexList" :format="format" />
    </van-dropdown-menu>

    <div class="title">属性继承</div>
    <van-dropdown-menu>
      <dict-dropdown-item v-model="status5" dictType="STATUS" disabled />
      <dict-dropdown-item v-model="sex5" dictType="SEX" title-class="yellowgreen" />
    </van-dropdown-menu>
  </div>
</template>
<style lang="less" scoped>
.dict-dropdown-item-demo {
  .title {
    margin-left: 12px;
    margin-top: 12px;
  }

  ::v-deep(.van-dropdown-menu) {
    .yellowgreen {
      color: yellowgreen !important;
    }
  }
}
</style>