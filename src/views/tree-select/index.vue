<script setup>
defineOptions({
  name: 'DictTreeSelectDemo'
})

import { ref, onMounted, onBeforeUnmount } from "vue"
const area1 = ref([])
const area2 = ref([1])
const area3 = ref([])
const area4 = ref([])
const area5 = ref([])
const area6 = ref([])
const area7 = ref([])
const area8 = ref([])
const area9 = ref([])
const area10 = ref([])
const area11 = ref([])
const area12 = ref([])
const area13 = ref([])
const area14 = ref([])
const area15 = ref([])
const area16 = ref([])
const area17 = ref([])

const dictChange = (val) => {
  console.log("dictChange返回值为：", val)
  alert("dictChange返回值为：" + JSON.stringify(val))
}

const disabledDataFun = (item) => {
  return Number(item.value) >= 10
}

const filterDataFun = (list) => {
  return list.filter(item => {
    return Number(item.value) < 10
  })
}

const fieldNames = ref({ text: 'deptName', value: 'deptId', children: 'children' })
const areaTreeData = ref([
  {
    "deptId": "1",
    "parentId": "2",
    "deptName": "福建省",
    "children": [
      {
        "deptId": "110",
        "parentId": "1",
        "deptName": "厦门市",
        "children": []
      },
      {
        "deptId": "111",
        "parentId": "1",
        "deptName": "漳州市",
        "children": []
      },
      {
        "deptId": "112",
        "parentId": "1",
        "deptName": "泉州市",
        "children": []
      }
    ]
  },
  {
    "deptId": "109",
    "parentId": "2",
    "deptName": "广东省",
    "children": [
      {
        "deptId": "113",
        "parentId": "109",
        "deptName": "深圳市",
        "children": []
      }
    ]
  }
])
const handleChangeStatus = () => {
  let num = Number(area2.value[0])
  num++
  if (num > 11) {
    area2.value = ["1"]
    return
  }
  area2.value = [String(num)]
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
  <van-form class="dict-tree-select-demo" input-align="left" label-align="top">
    <div class="title">普通用法</div>
    <dict-tree-select label="地区" placeholder="请选择" dictType="COUNTRY" v-model="area1"></dict-tree-select>
    <div class="title">动态赋值</div>
    <dict-tree-select v-model="area2" label="地区" placeholder="请选择" dictType="COUNTRY"></dict-tree-select>
    <div class="title">过滤赋值</div>
    <dict-tree-select v-model="area3" label="filters过滤" placeholder="请选择"
      :dictType="{ type: 'COUNTRY', filters: '5', reverse: true }"></dict-tree-select>
    <dict-tree-select v-model="area4" label="filterDataFun过滤" placeholder="请选择" dictType="COUNTRY"
      :filterDataFun="filterDataFun"></dict-tree-select>
    <dict-tree-select v-model="area5" label="叠加过滤" placeholder="请选择"
      :dictType="{ type: 'COUNTRY', filters: '5', reverse: true }" :filterDataFun="filterDataFun"></dict-tree-select>
    <div class="title">禁选选项</div>
    <dict-tree-select v-model="area6" label="disabledObj禁选" placeholder="请选择" dictType="COUNTRY"
      :disabledObj="{ disabledValues: '5' }"></dict-tree-select>
    <dict-tree-select v-model="area7" label="disabledDataFun禁选" placeholder="请选择" dictType="COUNTRY"
      :disabledDataFun="disabledDataFun"></dict-tree-select>
    <div class="title">自定义选项</div>
    <dict-tree-select v-model="area8" label="地区" placeholder="请选择" delChildren :treeData="areaTreeData"
      :field-names="fieldNames"></dict-tree-select>
    <div class="title">配置可清除</div>
    <dict-tree-select v-model="area9" label="地区" placeholder="请选择" clearable delChildren :treeData="areaTreeData"
      :field-names="fieldNames"></dict-tree-select>
    <dict-tree-select v-model="area10" label="有值时不展示箭头" placeholder="请选择" clearable :showArrow="false" delChildren
      :treeData="areaTreeData" :field-names="fieldNames"></dict-tree-select>
    <div class="title">配置keyValue</div>
    <dict-tree-select v-model="area11" label="keyValue=false" placeholder="请选择" delChildren :treeData="areaTreeData"
      :field-names="fieldNames" @dictChange="dictChange"></dict-tree-select>
    <dict-tree-select v-model="area12" label="keyValue=true" keyValue placeholder="请选择" delChildren
      :treeData="areaTreeData" :field-names="fieldNames" @dictChange="dictChange"></dict-tree-select>
    <div class="title">过滤层级</div>
    <dict-tree-select label="超过2级的不显示" placeholder="请选择" dictType="COUNTRY" maxLevel="2"
      v-model="area13"></dict-tree-select>
    <div class="title">最小可选的层级</div>
    <dict-tree-select label="第二级开始可选" placeholder="请选择" :selectParent="true" dictType="COUNTRY" minLevel="2"
      v-model="area17"></dict-tree-select>
    <dict-tree-select label="第二级开始或叶子节点可选" placeholder="请选择" :selectParent="true" dictType="COUNTRY" minLevel="2"
      :judgeLeaf="false" v-model="area17"></dict-tree-select>
    <div class="title">可以选择父级且默认不展开</div>
    <dict-tree-select label="可以选择父级且默认不展开" :expanded="false" placeholder="请选择" dictType="COUNTRY" :selectParent="true"
      v-model="area14"></dict-tree-select>
    <div class="title">全选和全不选控制</div>
    <dict-tree-select label="不显示全选" :showSelectAll="false" placeholder="请选择" dictType="COUNTRY" :selectParent="true"
      v-model="area15"></dict-tree-select>
    <dict-tree-select label="不显示全不选" :showUnSelectAll="false" placeholder="请选择" dictType="COUNTRY" :selectParent="true"
      v-model="area16"></dict-tree-select>
  </van-form>
</template>

<style lang="less" scoped>
.dict-tree-select-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>