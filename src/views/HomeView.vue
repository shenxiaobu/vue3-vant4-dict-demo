<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

// 获取路由实例
const router = useRouter()

// 获取所有路由配置（包括嵌套路由）
const routes = router.getRoutes().filter(route => {
  return !route.meta.hidden
})

const title = ref('')

const getResultRoutes = (title) => {
  return routes.filter(route => {
    if (!title) {
      return route
    }
    return route.meta.title.includes(title)
  })
}

const goPath = (path) => {
  router.push(path)
}
</script>

<template>
  <div class="home">
    <van-search v-model="title" placeholder="请输入搜索关键词" />
    <!-- 路由基本信息 -->
    <van-button type="primary" v-for="route in getResultRoutes(title)" :key="route.path + title"
      @click="goPath(route.path)">
      {{
        route.meta.title || route.name
      }}
    </van-button>
  </div>
</template>

<style lang="less" scoped>
.home {
  padding: 12px;

  .van-search {
    padding: 0;
  }

  .van-button {
    margin-top: 12px;
    margin-right: 10px;
  }
}
</style>
