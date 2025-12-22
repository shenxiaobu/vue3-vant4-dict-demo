<script setup>
defineOptions({
  name: "DictTagDemo"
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

const show = ref(true)
const close = () => {
  show.value = false;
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
  <div class="tag-demo">
    <div class="title">无dictType时modelValue就是label</div>
    <div class="demo-box">
      <dict-text modelValue="nice" class="huhu" size="small"></dict-text>
    </div>
    <div class="title">普通用法</div>
    <div class="demo-box">
      <dict-text modelValue="1" dictType="STATUS"></dict-text>
      <dict-text modelValue="2" dictType="STATUS"></dict-text>
      <dict-text modelValue="3" dictType="STATUS"></dict-text>
      <dict-text modelValue="4" dictType="STATUS"></dict-text>
      <dict-text modelValue="5" dictType="STATUS"></dict-text>
    </div>

    <div class="title">动态改变值</div>
    <div class="demo-box">
      <dict-text :modelValue="status" dictType="STATUS" size="large "></dict-text>
    </div>

    <div class="title">配置judgeTypeFun</div>
    <div class="demo-box">
      <dict-text modelValue="1" dictType="STATUS" size="large " :judgeTypeFun="judgeTypeFun"></dict-text>
      <dict-text modelValue="2" dictType="STATUS" size="large " :judgeTypeFun="judgeTypeFun"></dict-text>
      <dict-text modelValue="3" dictType="STATUS" size="large " :judgeTypeFun="judgeTypeFun"></dict-text>
      <dict-text modelValue="4" dictType="STATUS" size="large " :judgeTypeFun="judgeTypeFun"></dict-text>
      <dict-text modelValue="5" dictType="STATUS" size="large " :judgeTypeFun="judgeTypeFun"></dict-text>
    </div>

    <div class="title">配置judgeColorFun</div>
    <div class="demo-box">
      <dict-text modelValue="1" dictType="STATUS" size="large " :underLine="true"
        :judgeColorFun="judgeColorFun"></dict-text>
      <dict-text modelValue="2" dictType="STATUS" size="large " :judgeColorFun="judgeColorFun"></dict-text>
      <dict-text modelValue="3" dictType="STATUS" size="large " :judgeColorFun="judgeColorFun"></dict-text>
      <dict-text modelValue="4" dictType="STATUS" size="large " :judgeColorFun="judgeColorFun"></dict-text>
      <dict-text modelValue="5" dictType="STATUS" size="large " :judgeColorFun="judgeColorFun"></dict-text>
    </div>

    <div class="title">配置judgeDisabledFun</div>
    <div class="demo-box">
      <dict-text modelValue="1" dictType="STATUS" size="large " :judgeDisabledFun="judgeDisabledFun"></dict-text>
      <dict-text modelValue="2" dictType="STATUS" size="large " :judgeDisabledFun="judgeDisabledFun"></dict-text>
      <dict-text modelValue="3" dictType="STATUS" size="large " :judgeDisabledFun="judgeDisabledFun"></dict-text>
      <dict-text modelValue="4" dictType="STATUS" size="large " :judgeDisabledFun="judgeDisabledFun"></dict-text>
      <dict-text modelValue="5" dictType="STATUS" size="large " :judgeDisabledFun="judgeDisabledFun"></dict-text>
    </div>

    <div class="title">属性继承</div>
    <div class="demo-box">
      <dict-text modelValue="1" dictType="STATUS" size="large " :underLine="true"></dict-text>
      <dict-text modelValue="2" dictType="STATUS" size="large " plain></dict-text>
      <dict-text modelValue="3" dictType="STATUS" size="large " mark></dict-text>
      <dict-text modelValue="4" dictType="STATUS" size="large " round></dict-text>
      <dict-text modelValue="5" dictType="STATUS" size="large " closeable :show="show" @close="close"></dict-text>
    </div>

    <div class="title">插槽继承</div>
    <div class="demo-box">
      <dict-text modelValue="4" dictType="STATUS" size="large ">
        <template #default>
          default插槽
        </template>
      </dict-text>
    </div>

  </div>
</template>
<style lang="less" scoped>
.tag-demo {
  padding: 12px;

  .demo-box {
    padding: 12px 0;

    .van-tag-dict {
      margin-bottom: 12px;
      margin-right: 12px;
    }
  }
}
</style>
