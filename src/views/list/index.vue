<script setup>
defineOptions({
  name: "DictListDemo"
})

import { ref } from 'vue'
import { getLabelByCodeFilter } from "@/lib/vue3-vant4-dict"
const offset = ref({ x: 24, y: 66 });
// 模拟数据接口
const fetchListData = async (page, size, searchParams, sign) => {
  const params = { page, size, ...searchParams }
  // 实际项目中替换为真实接口调用
  console.log('请求参数:', { page, size, ...searchParams }, sign);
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
    }, 2000);
  });
  return promise;
};

const activeType = ref('normal')
const dictChange = (value) => {
  if (activeType.value === value) {
    // eslint-disable-next-line
    showToast('您当前已处于该模式');
    return
  }
  activeType.value = value
};

const searchParams = ref({ keyword: '', status: '' })

const DictListRef = ref(null)
const handleSearch = () => {
  DictListRef.value.handleSearch(searchParams.value)
};

const validateSearchParamsFun = (params) => {
  if (!params.keyword) {
    // eslint-disable-next-line
    showToast('请输入关键词');
    DictListRef.value.reset()
    return false
  } else {
    return true
  }
};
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
    <dict-list v-if="activeType === 'normal'" :fetchData="fetchListData" :enablePullRefresh="false"
      finished-text="兄弟，我已经到底了">
      <!-- 列表项插槽 -->
      <template #list-item="{ item }">
        <van-cell :title="item.id" :value="item.text" />
      </template>
    </dict-list>
    <dict-list v-if="activeType === 'pullRefresh'" :fetchData="fetchListData" finished-text="兄弟，我已经到底了">
      <!-- 列表项插槽 -->
      <template #list-item="{ item }">
        <van-cell :title="item.id" :value="item.text" />
      </template>
    </dict-list>

    <dict-list v-if="activeType === 'search'" ref="DictListRef" :fetchData="fetchListData" finished-text="兄弟，我已经到底了">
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

    <dict-list v-if="activeType === 'validate'" ref="DictListRef" :fetchData="fetchListData" :immediateLoad="false"
      :validateSearchParamsFun="validateSearchParamsFun" finished-text="兄弟，我已经到底了">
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