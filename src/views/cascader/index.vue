<script setup>
defineOptions({
  name: "DictCascaderDemo"
})
import { ref, onMounted, onBeforeUnmount } from 'vue'
const area1 = ref("")

const area2 = ref("1")
const area3 = ref("")
const area4 = ref("")
const area5 = ref("")
const area6 = ref("")
const area7 = ref("")
const area8 = ref("")
const area9 = ref("")
const area10 = ref("")
const area11 = ref("")
const area12 = ref("")
const area13 = ref("")
const area14 = ref("")
const area15 = ref("")
const area16 = ref("")
const area17 = ref("")
const area18 = ref("")
const area19 = ref("")
const area20 = ref("")
const area21 = ref("")
const area22 = ref("")
const area23 = ref("")
const area24 = ref("")
const area25 = ref("")
const area26 = ref("")

const handleChangeStatus = () => {
  let num = Number(area2.value)
  num++
  if (num > 11) {
    area2.value = "1"
    return
  }
  area2.value = String(num)
}

const filterDataFun = (list) => {
  return list.filter(item => {
    return Number(item.value) < 10
  })
}

const disabledDataFun = (item) => {
  return Number(item.value) >= 10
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

const dictChange = (val) => {
  console.log("dictChange返回值为：", val)
  alert("dictChange返回值为：" + JSON.stringify(val))
}

const showValueFun = (list, spacer) => {
  console.log("🚀 ~ showValueFun ~ list:", list, spacer)
  return list[list.length - 1]?.label || ""
}

const showTipsFun = (msg) => {
  // eslint-disable-next-line
  showToast({
    message: msg,
    position: 'bottom',
  })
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
  <van-form class="dict-cascader-demo" input-align="left" label-align="top">
    <div class="title">普通用法</div>
    <dict-cascader v-model="area1" label="地区" placeholder="请选择" dictType="COUNTRY"></dict-cascader>
    <div class="title">动态赋值</div>
    <dict-cascader v-model="area2" label="地区" placeholder="请选择" dictType="COUNTRY"></dict-cascader>
    <div class="title">过滤赋值</div>
    <dict-cascader v-model="area3" label="filters过滤" placeholder="请选择"
      :dictType="{ type: 'COUNTRY', filters: '5', reverse: true }"></dict-cascader>
    <dict-cascader v-model="area4" label="filterDataFun过滤" placeholder="请选择" dictType="COUNTRY"
      :filterDataFun="filterDataFun"></dict-cascader>
    <dict-cascader v-model="area5" label="叠加过滤" placeholder="请选择"
      :dictType="{ type: 'COUNTRY', filters: '5', reverse: true }" :filterDataFun="filterDataFun"></dict-cascader>
    <div class="title">禁选选项</div>
    <dict-cascader v-model="area6" label="disabledObj禁选" placeholder="请选择" dictType="COUNTRY"
      :disabledObj="{ disabledValues: '5' }"></dict-cascader>
    <dict-cascader v-model="area7" label="disabledDataFun禁选" placeholder="请选择" dictType="COUNTRY"
      :disabledDataFun="disabledDataFun"></dict-cascader>
    <div class="title">自定义选项</div>
    <dict-cascader v-model="area8" label="地区" placeholder="请选择" delChildren :treeData="areaTreeData"
      :field-names="fieldNames"></dict-cascader>
    <div class="title">配置可清除</div>
    <dict-cascader v-model="area9" label="地区" placeholder="请选择" clearable delChildren :treeData="areaTreeData"
      :field-names="fieldNames"></dict-cascader>
    <dict-cascader v-model="area10" label="有值时不展示箭头" placeholder="请选择" clearable :showArrow="false" delChildren
      :treeData="areaTreeData" :field-names="fieldNames"></dict-cascader>
    <div class="title">配置keyValue</div>
    <dict-cascader v-model="area11" label="keyValue=false" placeholder="请选择" delChildren :treeData="areaTreeData"
      :field-names="fieldNames" @dictChange="dictChange"></dict-cascader>
    <dict-cascader v-model="area12" label="keyValue=true" keyValue placeholder="请选择" delChildren
      :treeData="areaTreeData" :field-names="fieldNames" @dictChange="dictChange"></dict-cascader>

    <div class="title">层级配置</div>
    <dict-cascader v-model="area13" label="最小得选到第二层级" placeholder="请选择" dictType="COUNTRY" minLevel="2"></dict-cascader>
    <dict-cascader v-model="area14" label="最大只能选第一层级" placeholder="请选择" dictType="COUNTRY" maxLevel="1"></dict-cascader>
    <dict-cascader v-model="area15" label="必须选到最后一级" lastLevel placeholder="请选择" dictType="COUNTRY"></dict-cascader>
    <div class="title">提示语配置</div>
    <dict-cascader v-model="area16" label="配置tips" tips="恭喜发财" placeholder="请选择" dictType="COUNTRY"
      minLevel="2"></dict-cascader>
    <dict-cascader v-model="area17" label="配置showTipsFun" :showTipsFun="showTipsFun" placeholder="请选择"
      dictType="COUNTRY" lastLevel></dict-cascader>

    <div class="title">间隔符配置</div>
    <dict-cascader v-model="area18" label="间隔符-" spacer="-" placeholder="请选择" dictType="COUNTRY"></dict-cascader>

    <div class="title">选到最后一级触发确认</div>
    <dict-cascader v-model="area19" label="最后一级触发选择" finish placeholder="请选择" dictType="COUNTRY"></dict-cascader>

    <div class="title">配置显示值</div>
    <dict-cascader v-model="area20" label="showValueFun格式化" clearable :showValueFun="showValueFun" placeholder="请选择"
      dictType="COUNTRY"></dict-cascader>

    <div class="title">属性继承</div>
    <dict-cascader v-model="area21" label="继承field的required" required placeholder="请选择"
      dictType="COUNTRY"></dict-cascader>
    <dict-cascader v-model="area22" label="继承popup的round" :popup-round="false" placeholder="请选择"
      dictType="COUNTRY"></dict-cascader>
    <dict-cascader v-model="area23" label="继承cascader" cascader-placeholder="快点选起来" placeholder="请选择"
      dictType="COUNTRY"></dict-cascader>

    <div class="title">插槽继承</div>
    <dict-cascader v-model="area24" label="继承field" placeholder="请选择" dictType="COUNTRY">
      <template #left-icon>
        <van-icon name="user-circle-o" />
      </template>
    </dict-cascader>
    <dict-cascader v-model="area25" label="继承popup" placeholder="请选择" dictType="COUNTRY">
      <template #popup-overlay-content>
        <van-button type="success">遮罩层的内容插槽</van-button>
      </template>
    </dict-cascader>
    <dict-cascader v-model="area26" label="继承cascader" placeholder="请选择" dictType="COUNTRY">
      <template #cascader-option="{ option }">
        <van-button type="success">{{ option.label }}</van-button>
      </template>
    </dict-cascader>
  </van-form>
</template>
<style lang="less" scoped>
.dict-cascader-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>