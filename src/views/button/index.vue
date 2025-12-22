<script setup>
defineOptions({
  name: "DictButtonDemo"
})
import { onBeforeUnmount, onMounted, ref } from "vue"
const status = ref("1")

const handleChangeStatus = () => {
  let statusNum = Number(status.value)
  statusNum++
  if (statusNum > 5) {
    status.value = "1"
    return
  }
  status.value = String(statusNum)
}
const judgeTypeFun = (item) => {
  const obj = {
    "5": "primary",
    "4": "danger",
    "3": "success",
    "2": "warning",
    "1": "default"
  }
  return obj[item];
};

const judgeColorFun = (item) => {
  const obj = {
    "5": "red",
    "4": "orange",
    "3": "yellowgreen",
    "2": "green",
    "1": "blue"
  }
  return obj[item];
};

const judgeDisabledFun = (item) => {
  return ["2", "4"].includes(item)
};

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
  <div class="button-demo">
    <div class="title">modelValue代替原生text属性</div>
    <div class="demo-box">
      <dict-button class="hahaha" modelValue="提交" size="small"></dict-button>
    </div>
    <div class="title">普通用法</div>
    <div class="demo-box">
      <dict-button modelValue="1" dictType="STATUS" size="small"></dict-button>
      <dict-button modelValue="2" dictType="STATUS" size="small"></dict-button>
      <dict-button modelValue="3" dictType="STATUS" size="small"></dict-button>
      <dict-button modelValue="4" dictType="STATUS" size="small"></dict-button>
      <dict-button modelValue="5" dictType="STATUS" size="small"></dict-button>
    </div>

    <div class="title">动态改变值</div>
    <div class="demo-box">
      <dict-button :modelValue="status" dictType="STATUS" size="small"></dict-button>
    </div>

    <div class="title">配置judgeTypeFun</div>
    <div class="demo-box">
      <dict-button modelValue="1" dictType="STATUS" size="small" :judgeTypeFun="judgeTypeFun"></dict-button>
      <dict-button modelValue="2" dictType="STATUS" size="small" :judgeTypeFun="judgeTypeFun"></dict-button>
      <dict-button modelValue="3" dictType="STATUS" size="small" :judgeTypeFun="judgeTypeFun"></dict-button>
      <dict-button modelValue="4" dictType="STATUS" size="small" :judgeTypeFun="judgeTypeFun"></dict-button>
      <dict-button modelValue="5" dictType="STATUS" size="small" :judgeTypeFun="judgeTypeFun"></dict-button>
    </div>

    <div class="title">配置judgeColorFun</div>
    <div class="demo-box">
      <dict-button modelValue="1" dictType="STATUS" size="small" :judgeColorFun="judgeColorFun"></dict-button>
      <dict-button modelValue="2" dictType="STATUS" size="small" :judgeColorFun="judgeColorFun"></dict-button>
      <dict-button modelValue="3" dictType="STATUS" size="small" :judgeColorFun="judgeColorFun"></dict-button>
      <dict-button modelValue="4" dictType="STATUS" size="small" :judgeColorFun="judgeColorFun"></dict-button>
      <dict-button modelValue="5" dictType="STATUS" size="small" :judgeColorFun="judgeColorFun"></dict-button>
    </div>

    <div class="title">配置judgeDisabledFun</div>
    <div class="demo-box">
      <dict-button modelValue="1" dictType="STATUS" size="small" :judgeDisabledFun="judgeDisabledFun"></dict-button>
      <dict-button modelValue="2" dictType="STATUS" size="small" :judgeDisabledFun="judgeDisabledFun"></dict-button>
      <dict-button modelValue="3" dictType="STATUS" size="small" :judgeDisabledFun="judgeDisabledFun"></dict-button>
      <dict-button modelValue="4" dictType="STATUS" size="small" :judgeDisabledFun="judgeDisabledFun"></dict-button>
      <dict-button modelValue="5" dictType="STATUS" size="small" :judgeDisabledFun="judgeDisabledFun"></dict-button>
    </div>

    <div class="title">配置defaultVal</div>
    <div class="demo-box">
      <dict-button modelValue="8" defaultVal="找不到该字典值对应label" dictType="STATUS" size="small"
        :judgeDisabledFun="judgeDisabledFun"></dict-button>
    </div>

    <div class="title">配置emptyText</div>
    <div class="demo-box">
      <dict-button emptyText="未配置modelValue" modelValue="" dictType="STATUS" size="small"
        :judgeDisabledFun="judgeDisabledFun"></dict-button>
    </div>

    <div class="title">属性继承</div>
    <div class="demo-box">
      <dict-button modelValue="1" dictType="STATUS" size="small"></dict-button>
      <dict-button modelValue="2" dictType="STATUS" size="small" plain></dict-button>
      <dict-button modelValue="3" dictType="STATUS" size="small" square></dict-button>
      <dict-button modelValue="4" dictType="STATUS" size="small" round></dict-button>
      <dict-button modelValue="5" dictType="STATUS" size="small" disabled></dict-button>
    </div>

    <div class="title">插槽继承</div>
    <div class="demo-box">
      <dict-button modelValue="1" dictType="STATUS" size="small">
        <template #icon>
          <van-icon name="star-o" />
        </template>
      </dict-button>

      <dict-button modelValue="2" dictType="STATUS" size="small" plain loading loading-text="&nbsp;loading插槽">
        <template #loading>
          <van-icon name="weapp-nav" />
        </template>
      </dict-button>

      <dict-button modelValue="4" dictType="STATUS" size="small">
        <template #default>
          default 插槽
        </template>
      </dict-button>
    </div>

  </div>
</template>
<style lang="less" scoped>
.button-demo {
  padding: 12px;

  .demo-box {
    padding: 12px 0;

    .van-button-dict {
      margin-bottom: 12px;
      margin-right: 12px;
    }
  }
}
</style>
