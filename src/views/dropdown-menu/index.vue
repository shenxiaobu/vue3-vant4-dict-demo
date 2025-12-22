<script setup>
defineOptions({
  name: "DictDropdownMenuDemo"
})
import { ref } from "vue"

const data = ref([])

data.value = [
  {
    fieldName: "sex",
    props: {
      modelValue: "1",
      dictType: "SEX"
    }
  },
  {
    fieldName: "fruit",
    props: {
      modelValue: "1",
      dictType: "FRUITS"
    }
  }
]

const data2 = ref([
  {
    fieldName: "sex",
    props: {
      modelValue: "1",
      dictType: "SEX"
    }
  },
  {
    fieldName: "fruit",
    props: {
      modelValue: "1",
      data: [
        {
          label: "苹果",
          value: "1"
        },
        {
          label: "香蕉",
          value: "2"
        },
        {
          label: "橘子",
          value: "3"
        },
        {
          label: "西瓜",
          value: "4"
        }
      ]
    }
  }
])

const formData2 = ref({
  sex: "2",
  fruit: "2"
})

const dictChange = (data) => {
  console.log(data)
}
</script>
<template>
  <div class="dict-dropdown-menu-demo">
    <div class="title">普通渲染</div>
    <dict-dropdown-menu :data="data" @dictChange="dictChange"></dict-dropdown-menu>
    <div class="title">绑定modelValue</div>
    <dict-dropdown-menu v-model="formData2" :data="data2" @dictChange="dictChange"></dict-dropdown-menu>
  </div>
</template>
<style lang="less" scoped>
.dict-dropdown-menu-demo {
  .title {
    margin-left: 12px;
    margin-top: 12px;
  }
}
</style>