<script setup>
defineOptions({
  name: "DictListDemo"
})

import { reactive, ref, watch, onMounted, nextTick } from 'vue'
import { getLabelByCodeFilter } from "vue3-vant4-dict"
import { showToast } from "vant";
import { useRoute } from "vue-router"
const route = useRoute()
const offset = ref({ x: 24, y: 66 });
const pageSize = ref(10)
const DictListRef = ref(null)

const searchParams = reactive({ keyword: '', status: '' })

// 模拟数据接口
const fetchListData = async (page, size) => {
  const params = { page, size, ...searchParams }
  // 实际项目中替换为真实接口调用
  console.log('请求参数:', { page, size, ...searchParams });
  // 模拟网络请求
  const data = await getListApi(params)
  // 模拟返回数据
  return data
};

// 模拟接口：支持立即取消上一次请求
const getListApi = (params) => {
  const promise = new Promise((resolve) => {
    setTimeout(() => {
      // 生成模拟数据
      const data = [];
      const total = 50;
      for (let i = 0; i < params.size; i++) {
        const index = (params.page - 1) * params.size + i;
        if (index < total) {
          data.push({
            id: index,
            text: "关注公众号【爆米花小布】,提升前端开发效率",
            time: "2022-09-16 20:00:00",
          });
        }
      }
      resolve({ list: data, total });
    }, 1000);
  });
  return promise;
};

const activeType = ref('normal')
const dictChange = async (val) => {
  if (activeType.value === val) {
    showToast('您当前已处于该模式');
    return
  }
  if (searchParams.keyword && val === "validate") {
    await nextTick()
    setTimeout(() => {
      DictListRef.value.handleSearch()
    }, 300);
  }
  activeType.value = val
};


const handleSearch = () => {
  DictListRef.value.handleSearch()
};

const validateSearchParamsFun = () => {
  if (!searchParams.keyword) {
    showToast('请输入关键词');
    return false
  } else {
    return true
  }
};

// 监听 query 变化（首次加载和后续变化都会触发）
watch(
  () => route.query, // 监听的目标：路由 query
  (newQuery) => {
    if (newQuery) {
      if (newQuery.pageSize) {
        pageSize.value = Number(newQuery.pageSize)
      }
      if (newQuery.keyword) {
        searchParams.keyword = newQuery.keyword
      }
    }
  },
  { immediate: true } // 立即执行一次（处理首次加载的 query）
)

// 新增：挂载时添加监听，卸载时移除
onMounted(() => {
  if (searchParams.keyword && activeType.value === "validate") {
    DictListRef.value.handleSearch()
  }
})


</script>
<template>
  <div class="dict-list-demo">
    <van-floating-bubble class="list-type" :offset="offset" axis="xy" magnetic="x">
      <dict-popover dictType="LIST_TYPE" @dictChange="dictChange">
        <template #reference>
          <van-button type="primary" size="small">{{ getLabelByCodeFilter(activeType, "LIST_TYPE") }}</van-button>
          <!-- <dict-button type="primary" size="small" v-model="activeType" dictType="LIST_TYPE"></dict-button> 等价于上一行代码 免去引入getLabelByCodeFilter-->
        </template>
      </dict-popover>
    </van-floating-bubble>
    <dict-list v-if="activeType === 'normal'" :pageSize="pageSize" :fetchData="fetchListData" :enablePullRefresh="false"
      finished-text="兄弟，我已经到底了">
      <!-- 列表项插槽 -->
      <template #list-item="{ item }">
        <van-cell :title="item.id" :value="item.text" />
      </template>
    </dict-list>
    <dict-list v-if="activeType === 'pullRefresh'" :pageSize="pageSize" :fetchData="fetchListData"
      finished-text="兄弟，我已经到底了">
      <!-- 列表项插槽 -->
      <template #list-item="{ item }">
        <van-cell :title="item.id" :value="item.text" />
      </template>
    </dict-list>

    <dict-list v-if="activeType === 'search'" ref="DictListRef" :pageSize="pageSize" :fetchData="fetchListData"
      finished-text="兄弟，我已经到底了">
      <!-- 搜索条件插槽 -->
      <template #search>
        <van-sticky class="search-wrap">
          <van-search v-model="searchParams.keyword" show-action placeholder="请输入关键词" @search="handleSearch">
            <template #action>
              <div @click="handleSearch">搜索</div>
            </template>
          </van-search>
        </van-sticky>
      </template>
      <!-- 列表项插槽 -->
      <template #list-item="{ item }">
        <van-cell :title="item.id" :value="item.text" />
      </template>
    </dict-list>

    <dict-list v-if="activeType === 'validate'" ref="DictListRef" :pageSize="pageSize" :fetchData="fetchListData"
      :immediateLoad="false" :validateSearchParamsFun="validateSearchParamsFun" finished-text="兄弟，我已经到底了">
      <!-- 搜索条件插槽 -->
      <template #search>
        <van-sticky class="search-wrap">
          <van-search v-model="searchParams.keyword" show-action placeholder="请输入关键词" @search="handleSearch">
            <template #action>
              <div @click="handleSearch">搜索</div>
            </template>
          </van-search>
        </van-sticky>
      </template>
      <!-- 列表项插槽 -->
      <template #list-item="{ item }">
        <van-cell :title="item.id" :value="item.text" />
      </template>
    </dict-list>
  </div>
</template>
<style>
.van-floating-bubble.list-type {
  width: fit-content;
  border-radius: 4px;
  background: transparent;
}
</style>

<style lang="less" scoped>
.dict-list-demo {
  .search-wrap {
    background: #fff;
  }

  ::v-deep(.van-cell__title) {
    flex-grow: unset;
    flex-shrink: 0;
  }

  ::v-deep(.van-cell__value) {
    flex-grow: 1;
  }
}
</style>