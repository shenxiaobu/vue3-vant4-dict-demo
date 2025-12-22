<script setup>
defineOptions({
  name: "DictButtonsDemo"
})
import { Icon as VanIcon } from 'vant';
const buttonList1 = [
  {
    text: "按钮1",
    type: "primary",
  },
  {
    text: "按钮2",
    type: "success",
    plain: true
  },
];

const buttonList2 = [
  {
    dictType: "STATUS",
    modelValue: "2",
  },
  {
    dictType: "STATUS",
    modelValue: "3",
  },
  {
    dictType: "STATUS",
    modelValue: "4",
  },
  {
    dictType: "STATUS",
    modelValue: "8",
    defaultVal: "该字典值找不到对应label"
  },
  {
    dictType: "STATUS",
    emptyText: "未配置modelValue"
  },
]

const buttonList3 = [
  {
    dictType: "STATUS",
    modelValue: "9",
  },
  {
    dictType: "STATUS",
    modelValue: "2",
    slotList: [
      {
        slotName: 'icon',
        // render 函数：返回 VNode 结构
        render: (h) => {
          return h(VanIcon, { name: 'chat-o' });
        }
      }
    ],
    onClick: () => {
      alert("点击了按钮success")
    }
  },
  {
    dictType: "STATUS",
    modelValue: "4",
    round: true,
    iconPosition: 'right',
    slotList: [
      {
        slotName: 'icon',
        // render 函数：返回 VNode 结构
        render: "<van-icon name='chat-o'></van-icon>"
      }
    ],
    onClick: () => {
      alert("点击了按钮warning")
    }
  },
]

const buttonList4 = [
  {
    modelValue: "",
    dictType: "STATUS",
  },
  {
    dictType: "STATUS",
    modelValue: "1",
  },
  {
    dictType: "STATUS",
    modelValue: "2",
  },
  {
    dictType: "STATUS",
    modelValue: "3",
    disabled: false,
  },
  {
    dictType: "STATUS",
    modelValue: "4",
  },
  {
    dictType: "STATUS",
    modelValue: "5",
  },
]

</script>
<template>
  <div class="dict-buttons-demo">
    <div class="title">普通使用</div>
    <dict-buttons col="2" :buttonList="buttonList1" gap="12"></dict-buttons>
    <div class="title">渲染字典</div>
    <dict-buttons col="3" :buttonList="buttonList2" :gap="8"></dict-buttons>
    <div class="title">插槽和事件</div>
    <dict-buttons :col="2" :buttonList="buttonList3" :gap="24" defaultVal="无对应数据"></dict-buttons>
    <div class="title">配置gap为数组</div>
    <dict-buttons :col="4" :buttonList="buttonList4" :gap="[24, 8]" emptyText="modelValue没值"></dict-buttons>
    <div class="title">配置字典类型</div>
    <dict-buttons :col="3" dictType="STATUS" :gap="[24, 8]"></dict-buttons>
  </div>
</template>
<style lang="less" scoped>
.dict-buttons-demo {
  padding: 12px;

  .title {
    margin: 12px 0;
  }
}
</style>