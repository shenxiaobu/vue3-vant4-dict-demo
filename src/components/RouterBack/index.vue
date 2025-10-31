<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
const router = useRouter()
const route = useRoute()
defineOptions({
  name: 'RouterBack'
})

const showBack = computed(() => {
  return route.name !== 'home'
})
const onClick = () => {
  router.back()
}
</script>
<template>
  <van-floating-bubble class="back" v-if="showBack" axis="xy" magnetic="x" @click="onClick" />
</template>
<style>
.van-floating-bubble.back {
  background: transparent;
  background: url("./imgs//back.png") no-repeat center/ 100% 100%;
}
</style>