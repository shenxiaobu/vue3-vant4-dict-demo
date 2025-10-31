<script setup>
defineOptions({
  name: "DictPopoverDemo"
})

const dictChange = (val) => {
  alert("🚀 ~ dictChange ~ val:" + JSON.stringify(val))
}

const diyData = [
  {
    text: "男",
    value: 1
  },
  {
    text: "女",
    value: 2
  },
  {
    text: "未知",
    value: 3,
    disabled: true
  }
]
</script>
<template>
  <div class="dict-action-sheet-demo">
    <div class="title">使用字典数据</div>
    <dict-popover dictType="SEX" @select="handleSelect" @dictChange="dictChange">
      <template #reference>
        <van-button type="primary">popover</van-button>
      </template>
    </dict-popover>
    <div class="title">自定义数据</div>
    <dict-popover :data="['男', '女']" @select="handleSelect" @dictChange="dictChange">
      <template #reference>
        <van-button type="primary">popover</van-button>
      </template>
    </dict-popover>
    <dict-popover :data="diyData" @select="handleSelect" @dictChange="dictChange">
      <template #reference>
        <van-button type="primary">popover</van-button>
      </template>
    </dict-popover>
  </div>
</template>
<style lang="less" scoped>
.dict-action-sheet-demo {
  padding: 12px;

  .title {
    margin: 12px 0;
  }

  ::v-deep .van-popover__wrapper+.van-popover__wrapper {
    margin-left: 12px !important;
  }
}
</style>