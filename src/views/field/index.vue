<script setup>
defineOptions({
  name: "DictFieldDemo"
})
import { ref } from 'vue'
const name1 = ref('')
const name2 = ref('')
const phone = ref('')
const idCard = ref('')
const email = ref('')
const address = ref('')

const mask1 = ref('')
const mask2 = ref('')
const mask3 = ref('')
const mask4 = ref('')
const mask5 = ref('')
</script>
<template>
  <van-form class="dict-field-demo" input-align="right" label-align="left">
    <div class="title">普通用法</div>
    <dict-field label="姓名" v-model="name1" placeholder="请输入姓名" clearable></dict-field>
    <div class="title">便捷脱敏用法</div>
    <dict-field label="姓名" v-model="name2" placeholder="请输入姓名" clearable maskType="name"></dict-field>
    <dict-field label="手机号" v-model="phone" placeholder="请输入手机号" clearable maskType="mobile"></dict-field>
    <dict-field label="邮箱" v-model="email" placeholder="请输入邮箱" clearable maskType="email"></dict-field>
    <dict-field label="身份证号" v-model="idCard" placeholder="请输入身份证号" clearable maskType="idCard"></dict-field>
    <dict-field label="家庭住址" v-model="address" placeholder="请输入家庭住址" clearable maskType="address"></dict-field>

    <div class="title">自定义脱敏用法</div>
    <dict-field label="仅展示前三位" v-model="mask1" placeholder="请输入" clearable :maskStart="3"></dict-field>
    <dict-field label="仅展示后三位" v-model="mask2" placeholder="请输入" clearable :maskEnd="3"></dict-field>
    <dict-field label="脱敏中间三位" v-model="mask3" placeholder="请输入" clearable :maskMiddle="3"></dict-field>
    <dict-field label="前三后四" v-model="mask4" placeholder="请输入" clearable maskStart="3" maskEnd="4"></dict-field>
    <dict-field label="前三后四中四" v-model="mask5" placeholder="请输入" clearable maskStart="3" maskEnd="4"
      maskMiddle="2"></dict-field>

    <dict-field label="前1中2X后3" v-model="mask1" placeholder="请输入" clearable :maskType="[1, 2, 3, 'X']"></dict-field>
    <dict-field label="前3中2&后1" v-model="mask1" placeholder="请输入" clearable
      :maskType="{ start: 3, middle: 2, end: 1, symbol: '&' }"></dict-field>

    <div class="title">属性继承</div>
    <dict-field label="姓名" v-model="name2" placeholder="请输入姓名" clearable maskType="name" colon></dict-field>
    <dict-field label="手机号" v-model="phone" placeholder="请输入手机号" clearable maskType="mobile" required></dict-field>
    <dict-field label="邮箱" v-model="email" placeholder="请输入邮箱" clearable maskType="email"
      clear-trigger="always"></dict-field>
    <dict-field label="身份证号" v-model="idCard" placeholder="请输入身份证号" clearable maskType="idCard" clickable></dict-field>
    <dict-field label="家庭住址" v-model="address" placeholder="请输入家庭住址" clearable maskType="address" is-link></dict-field>

    <div class="title">插槽继承</div>
    <dict-field label="left-icon" v-model="name2" placeholder="请输入姓名"
      @click-input="() => { console.log('clickInput事件') }" clearable maskType="name">
      <template #left-icon>
        <van-icon name="user-circle-o" />
      </template>
    </dict-field>
    <dict-field label="right-icon" v-model="phone" placeholder="请输入手机号" clearable maskType="mobile">
      <template #right-icon>
        <van-icon name="user-circle-o" />
      </template>
    </dict-field>
    <dict-field label="button" v-model="email" placeholder="请输入邮箱" clearable maskType="email" clear-trigger="always">
      <template #button>
        <van-icon name="user-circle-o" />
      </template>
    </dict-field>
    <dict-field label="error-message" v-model="idCard" placeholder="请输入身份证号" clearable maskType="idCard"
      error-message="错误啦">
      <template #error-message>
        <van-tag type="danger" size="small">身份证格式错误</van-tag>
      </template>
    </dict-field>
    <dict-field label="extra" v-model="address" placeholder="请输入家庭住址" clearable maskType="address">
      <template #extra>
        <van-tag type="danger" size="small">extra</van-tag>
      </template>
    </dict-field>
  </van-form>
</template>
<style lang="less" scoped>
.dict-field-demo {
  .title {
    margin-left: 12px;
    margin-top: 12px;
  }
}
</style>