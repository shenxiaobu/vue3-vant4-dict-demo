<script setup>
defineOptions({
  name: "DictCellsDemo"
})
import { Icon as VanIcon } from 'vant';
const cellList01 = [
  {
    title: "值不在字典范围内, ",
    modelValue: "8",
    dictType: "SEX"
  },
  {
    title: "值不在字典范围内, ",
    modelValue: "8",
    dictType: "SEX",
    dictOptions: {
      defaultVal: "私自修改defaultVal"
    }
  },
  {
    title: "正常没值时",
    modelValue: "",
  },
  {
    title: "正常没值时",
    modelValue: "",
    defaultVal: "私自修改defaultVal"
  },
  {
    title: "mask没值时",
    modelValue: "",
    maskType: "mobile"
  },
  {
    title: "mask没值时",
    modelValue: "",
    maskType: "mobile",
    defaultVal: "私自修改defaultVal"
  },
  {
    title: "dateFormat没值时",
    modelValue: "",
    dateFormat: "date"
  },
  {
    title: "dateFormat没值时",
    modelValue: "",
    dateFormat: "date",
    defaultVal: "私自修改defaultVal"
  },
]
const cellList1 = [
  {
    title: "姓名",
    maskType: "name",
    modelValue: "沈小布",
  },
  {
    title: "性别",
    dictType: "SEX",
    modelValue: "1",
  },
  {
    title: "生日",
    dateFormat: "date",
    modelValue: new Date(),
  },
  {
    title: "手机",
    maskType: "mobile",
    modelValue: "18850286688",
  },
  {
    title: "邮箱",
    maskType: "email",
    modelValue: "18850286688@163.com",
  },
  {
    title: "自我介绍",
    modelValue: "vue3-vant4-dict让您的开发效率提升三倍，走过路过不要错过，用心学起来，绝对不亏，面试找工作加分，来吧兄弟们。",
  },
];

const cellList2 = [
  {
    title: "姓名",
    maskType: "name",
    modelValue: "沈小布",
  },
  {
    title: "性别",
    dictType: "SEX",
    modelValue: "1",
  },
  {
    title: "生日",
    dateFormat: "date",
    modelValue: new Date(),
  },
  {
    title: "手机",
    maskType: "mobile",
    modelValue: "18850286688",
  },
  {
    title: "邮箱",
    maskType: "email",
    cellWidth: "100%",
    modelValue: "18850286688@163.com",
  },
  {
    title: "自我介绍",
    cellWidth: "100%",
    valueClass: "pink line-clamp-4",
    modelValue: "我配置了valueClass为line-clamp-4，可实现超过4行溢出隐藏，接受1到8行的溢出隐藏。此处我还给valueClass配置了pink类名，此类名需要您自行根据类名定义样式。vue3-vant4-dict让您的开发效率提升三倍，走过路过不要错过，用心学起来，绝对不亏，面试找工作加分，来吧兄弟们。",
  },
]

const cellList3 = [
  {
    title: "姓名",
    maskType: "name",
    modelValue: "沈小布",
  },
  {
    title: "性别",
    dictType: "SEX",
    modelValue: "1",
  },
  {
    title: "生日",
    dateFormat: "date",
    modelValue: new Date(),
  },
  {
    title: "手机",
    maskType: "mobile",
    modelValue: "18850286688",
  },
  {
    title: "籍贯",
    cellWidth: "100%",
    dictType: "COUNTRY",
    modelValue: "2",
  },
  {
    title: "详细地址",
    cellWidth: "100%",
    dictType: "COUNTRY",
    showTreePath: true,
    modelValue: "5",
  },
  {
    title: "邮箱",
    maskType: "email",
    cellWidth: "100%",
    modelValue: "18850286688@163.com",
  },
  {
    title: "自我介绍",
    cellWidth: "100%",
    valueClass: "line-clamp-4",
    titleStyle: {
      color: 'purple',
      fontSize: "24px",
      lineHeight: "36px",
      fontWeight: "bold"
    },
    modelValue: "cellStyle不可配置display、width、gap、flex-direction，否则不生效。titleStyle优先级低于cellList里面子项的titleStyle",
  },
]

const cellStyle = {
  backgroundColor: "#f5f5f5",
  padding: "6px 12px",
  borderRadius: "8px",
};

const titleStyle = {
  color: "red"
};

const cellList4 = [
  {
    title: "姓名",
    maskType: "name",
    modelValue: "沈小布",
    slotList: [
      {
        slotName: 'icon',
        // render 函数：返回 VNode 结构
        render: (h, scope) => {
          return h(VanIcon, { name: 'star-o', class: 'slot-icon' });
        }
      },
      {
        slotName: 'right-icon',
        // render 函数：返回 VNode 结构
        render: (h, scope) => {
          return h(VanIcon, { name: 'like-o', class: 'slot-icon' });
        }
      }
    ]
  },
  {
    title: "我是很长很长很长很长很长很长的title",
    titleWidth: "100px",
    valueAlign: "left",
    titleClass: ["line-clamp-1"],
    valueClass: { "line-clamp-1": true },
    modelValue: "我是很长很长很长很长很长很长的Value"
  },
  {
    title: "自我介绍",
    cellWidth: "100%",
    valueClass: "line-clamp-4",
    titleAlign: "top",
    titleStyle: {
      color: 'purple',
      fontSize: "24px",
      lineHeight: "36px",
      fontWeight: "bold"
    },
    modelValue: "可通过slotList配置插槽，title也支持line-clamp-N，1行到8行的溢出隐藏。titleClass、valueClass支持字符串、数组、对象。",
  },
]

</script>
<template>
  <div class="dict-buttons-demo">
    <div class="title">全局配置defaultVal</div>
    <dict-cells :cellList="cellList01" gap="12" defaultVal="defaultVal"></dict-cells>
    <div class="title">普通使用</div>
    <dict-cells :cellList="cellList1" gap="12"></dict-cells>
    <div class="title">配置col、gap、itemGap、valueAlign、cellWidth、valueClass</div>
    <dict-cells col="2" :cellList="cellList2" :gap="[24, 8]" itemGap="6" value-align="left"></dict-cells>
    <div class="title">配置titleAlign、cellStyle、titleStyle</div>
    <dict-cells :col="2" titleAlign="top" :cellStyle="cellStyle" :titleStyle="titleStyle"
      :cellList="cellList3"></dict-cells>
    <div class="title">插槽配置</div>
    <dict-cells :cellList="cellList4"></dict-cells>
  </div>
</template>
<style lang="less" scoped>
.dict-buttons-demo {
  .title {
    margin: 0 12px;
    margin-top: 12px;
  }

  ::v-deep .pink {
    color: pink;
  }

  ::v-deep .slot-icon {
    line-height: inherit;
  }
}
</style>