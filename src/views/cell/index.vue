<script setup>
defineOptions({
  name: "DictCellDemo"
})
</script>
<template>
  <van-form class="dict-cell-demo">
    <dict-cell title="配置defaultVal" modelValue="7" defaultVal="defaultVal" dictType="SEX"></dict-cell>
    <dict-cell title="配置emptyText" modelValue="" emptyText="emptyText" dictType="SEX"></dict-cell>
    <dict-cell title="空值" modelValue="3123ha" dateFormat="date"></dict-cell>
    <dict-cell title="姓名" class="huhu" modelValue="沈小布" maskType="name"></dict-cell>
    <dict-cell title="性别" modelValue="1" dictType="SEX"></dict-cell>
    <dict-cell title="性别" modelValue="1,2" dictType="SEX"></dict-cell>
    <dict-cell title="性别" :modelValue="['1', '2']" dictType="SEX"></dict-cell>
    <dict-cell title="身份证号码" modelValue="350624199501051314" maskType="idCard"></dict-cell>
    <dict-cell title="出生日期" modelValue="19950105" dateFormat="date"></dict-cell>
    <dict-cell title="手机号" modelValue="18850285688" maskType="mobile"></dict-cell>
    <dict-cell title="邮箱" modelValue="18850285688@qq.com" maskType="email"></dict-cell>
    <dict-cell title="公司" modelValue="爆米花小布集团"></dict-cell>
    <dict-cell title="籍贯" modelValue="8" dictType="COUNTRY" :showTreePath="true"></dict-cell>
    <dict-cell title="籍贯" :modelValue="['8', '9']" dictType="COUNTRY" :showTreePath="true"></dict-cell>
    <dict-cell title="籍贯" modelValue="8,3" dictType="COUNTRY" :showTreePath="true"></dict-cell>
    <dict-cell title="家庭住址" modelValue="萨达撒大声地阿萨德阿萨德萨达" maskType="address"></dict-cell>
    <div class="title">自定义脱敏用法</div>
    <dict-cell title="前三后四X代替*" modelValue="18850285688" :maskType="[3, 0, 4, 'X']"></dict-cell>
    <dict-cell title="前三后四X代替*" modelValue="18850285688" :maskType="{ start: 3, end: 4, symbol: 'X' }"></dict-cell>
    <dict-cell title="前三后四X代替*" modelValue="18850285688" maskStart="3" maskEnd="4" maskSymbol="X"></dict-cell>
    <dict-cell title="前三中2后四~代替*" modelValue="18850285688" :maskType="[3, 2, 4, '~']"></dict-cell>
    <dict-cell title="前三中2后四~代替*" modelValue="18850285688"
      :maskType="{ start: 3, middle: 2, end: 4, symbol: '~' }"></dict-cell>
    <dict-cell title="前三中2后四~代替*" modelValue="18850285688" maskStart="3" maskMiddle="2" maskEnd="4"
      maskSymbol="~"></dict-cell>
  </van-form>
</template>
<style lang="less" scoped>
.dict-cell-demo {
  .title {
    margin-top: 12px;
    margin-left: 12px;
  }
}
</style>