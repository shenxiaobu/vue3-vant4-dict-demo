<script setup>
defineOptions({
  name: "DictActionSheetDemo"
})

const dictChange = (val) => {
  alert("🚀 ~ dictChange ~ val:" + JSON.stringify(val))
}

const diyData = [
  {
    name: "男",
    value: 1
  },
  {
    name: "女",
    value: 2
  },
  {
    name: "未知",
    value: 3,
    disabled: true
  }
]
</script>
<template>
  <div class="dict-action-sheet-demo">
    <div class="title">使用字典数据</div>
    <dict-action-sheet title="性别" action-sheet-cancel-text="取消" dictType="SEX"
      @dictChange="dictChange"></dict-action-sheet>
    <div class="title">自定义数据</div>
    <dict-action-sheet title="性别" action-sheet-cancel-text="取消" :data="['男', '女']"
      @dictChange="dictChange"></dict-action-sheet>
    <dict-action-sheet title="性别" action-sheet-cancel-text="取消" :data="diyData"
      @dictChange="dictChange"></dict-action-sheet>

    <div class="title">keyValue</div>
    <dict-action-sheet title="性别" keyValue :data="diyData" @dictChange="dictChange"></dict-action-sheet>

    <div class="title">属性继承</div>
    <dict-action-sheet title="继承cell" keyValue label="cell的lebel属性继承" :data="diyData"
      @dictChange="dictChange"></dict-action-sheet>

    <dict-action-sheet title="继承actionSheet" keyValue action-sheet-title="actionSheet的title属性继承" :data="diyData"
      @dictChange="dictChange"></dict-action-sheet>

    <div class="title">事件继承</div>
    <dict-action-sheet title="继承actionSheet" keyValue action-sheet-title="actionSheet的select事件继承" :data="diyData"
      @action-sheet-select="dictChange"></dict-action-sheet>

    <div class="title">插槽继承</div>
    <dict-action-sheet title="插槽继承" keyValue :data="diyData" @dictChange="dictChange">
      <template #label>
        cell的lebel插槽继承
      </template>
      <template #action-sheet-description>
        actionSheet的description插槽继承
      </template>
      <template #action-sheet-action="{ action, index }">
        <div>{{ index }} {{ action.name }}</div>
      </template>
    </dict-action-sheet>
  </div>
</template>
<style lang="less" scoped>
.dict-action-sheet-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>