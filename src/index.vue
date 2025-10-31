<script setup>
defineOptions({
  name: "DictTabs"
})
import { Tab as VanTab, Tabs as VanTabs } from "vant"
import "vant/es/tab/style"
import "vant/es/tabs/style"

import { reactive, toRaw, ref, watch, computed, onMounted, useAttrs, useSlots, toRefs, nextTick } from "vue";
import store from "~/store/index";

const attrs = useAttrs()
const slots = useSlots()
const emits = defineEmits(["dictChange", 'change']);

const props = defineProps({
  data: {
    type: Array,
  },
  //格式化数据
  format: {
    type: Object,
    default: () => {
      return {
        label: "label",
        value: "value",
        disabled: "disabled"
      }
    }
  },
  //是否返回键值
  keyValue: {
    type: Boolean,
    default: false
  },
  dictType: {
    type: [String, Object]
  }, //请求的码表值
  disableObj: {
    type: Object
  },
  //过滤函数
  filterDataFun: {
    type: Function
  },
  //禁用函数
  disabledDataFun: {
    type: Function
  }
})
const { data, format, keyValue, dictType, disableObj, filterDataFun, disabledDataFun } = toRefs(props)

let type = ref("") //请求字典类型

const listData = reactive({ list: [] })

const dictConfig = toRaw(store.state.dictConfig)

const isGettingAllDictTypes = computed(() => {
  return store.state.isGettingAllDictTypes
})

const isGettingDictTypes = computed(() => {
  return store.state.isGettingDictTypes
})


// 监听常量name
watch(isGettingDictTypes, (next) => {
  if (!next.includes(type.value) && !data?.value) {
    getDictionary_option();
  }
})

watch(isGettingAllDictTypes, (val) => {
  if (!val && !data?.value) {
    getDictionary_option();
  }
})

watch(data, async (val) => {
  if (!val) { return }
  let diyList = JSON.parse(JSON.stringify(val));

  // 兼容自定义数据 非对象形式
  if (diyList.length > 0 && diyList[0][format.value.value]) {
    diyList = diyList.map((item) => {
      return {
        [dictConfig.format.value]: item[format.value.value],
        [dictConfig.format.label]: item[format.value.label],
        [dictConfig.format.disabled]: item[format.value.disabled],
        ...item
      };
    });
  } else {
    diyList = diyList.map((item) => {
      return {
        [dictConfig.format.value]: item,
        [dictConfig.format.label]: item
      };
    });
  }

  // 解决自定义选项 和 非自定义选项同时使用时  非自定义选项初次渲染时 底部激活项 位置不准确问题
  setTimeout(async () => {
    listData.list = diyList
    await nextTick()
    VanTabsRef.value?.resize()
  }, 300);
}, {
  immediate: true, // 首次执行
})

// 确认选项
const handdleChange = (val) => {
  if (!keyValue.value) {
    emits("dictChange", val)
  } else {
    const dictObj = listData.list.find(item => {
      return item[dictConfig.format.value] === val
    })
    emits("dictChange", dictObj);
  }
  emits("change", val)
}

const getDictionary_option = async () => {

  if (!dictType.value || (data.value && data.value.length >= 0)) {
    return
  }

  //获取该类型字典数据
  let dictData = [];
  if (typeof dictType.value === "object") {
    type.value = dictType.value.type;
    const allDictData = await store.actions.getDictDataObj(type.value);
    dictData = [].concat(allDictData[type.value]);
    const {
      filters,
      filterType = dictConfig.format.value,
      reverse = false,
    } = dictType.value;
    const filtersArr =
      typeof filters === "string" ? filters.split(",") : filters;
    if (reverse) {
      dictData = dictData.filter((item) => {
        return !filtersArr.includes(item[filterType]);
      });
    } else {
      dictData = dictData.filter((item) => {
        return filtersArr.includes(item[filterType]);
      });
    }
  } else {
    type.value = dictType.value;
    const allDictData = await store.actions.getDictDataObj(type.value);
    dictData = [].concat(allDictData[type.value]);
  }

  //使用函数过滤数据
  if (filterDataFun.value) {
    dictData = filterDataFun.value(dictData);
  }

  //使用函数禁用数据  改为 disabledDataFun 优先级 比 disableObj 更高 且可覆盖原始数据的disabled属性
  if (disabledDataFun.value) {
    dictData = dictData.map((item) => {
      return {
        ...item,
        [dictConfig.format.disabled]: disabledDataFun.value(item)
      }
    })
  } else if (disableObj.value) { // disableObj 不可覆盖原始数据的disabled属性
    const {
      disabledValues,
      disabledType = dictConfig.format.value,
      reverse = false,
    } = disableObj.value;
    const disableList =
      typeof disabledValues === "string" ? disabledValues.split(",") : disabledValues;
    if (reverse) {
      dictData = dictData.map((item) => {
        const targetItem = JSON.parse(JSON.stringify(item));
        targetItem[dictConfig.format.disabled] =
          !disableList.includes(targetItem[disabledType]) || targetItem[dictConfig.format.disabled];
        return targetItem;
      });
    } else {
      dictData = dictData.map((item) => {
        const targetItem = JSON.parse(JSON.stringify(item));
        targetItem[dictConfig.format.disabled] =
          disableList.includes(targetItem[disabledType]) || targetItem[dictConfig.format.disabled];
        return targetItem;
      });
    }
  }
  listData.list = dictData

  await nextTick()
  VanTabsRef.value?.resize()
};

onMounted(() => {
  if (!data?.value) {
    getDictionary_option();
  }
})

// 关键：计算属性 - 预处理插槽名（去掉 'tab-' 前缀）
const processedTabSlots = computed(() => {
  const result = {};
  // 遍历 $slots，处理每个插槽名
  Object.entries(slots).forEach(([originalName, slotContent]) => {
    if (originalName.startsWith('tab-')) {
      const processedName = originalName.replace('tab-', '');
      // 存储“处理后名称”和“原始名称”的映射
      result[processedName] = {
        originalName,
        slotContent // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
      };
    }
  });
  return result;
});

// 计算Calendar的属性
const tabAttrs = computed(() => {
  const result = {};
  // 关键：遍历 attrs 的键值对（对象需用 Object.entries 转成数组再遍历）
  Object.entries(attrs).forEach(([key, value]) => {
    if (key.startsWith("tab-")) {
      const processedKey = key.replace("tab-", "");
      result[processedKey] = value;
    }
    if (key.startsWith("onTab")) {
      const processedKey = key.replace("Tab", "");
      result[processedKey] = value;
    }
  })
  return result;
})

// 计算Calendar的属性
const tabsAttrs = computed(() => {
  const result = {};
  // 关键：遍历 attrs 的键值对（对象需用 Object.entries 转成数组再遍历）
  Object.entries(attrs).forEach(([key, value]) => {
    if (!key.startsWith("tab-") && !key.startsWith("onTab")) {
      result[key] = value;
    }
  })
  return result;
})

const VanTabsRef = ref(null)
const getVanTabsRef = () => {
  return VanTabsRef.value
}
const VanTabRefs = ref([])
const getVanTabRefs = () => {
  return VanTabRefs.value
}
defineExpose({ getVanTabsRef, getVanTabRefs })
</script>
<template>
  <van-tabs ref="VanTabsRef" v-bind="tabsAttrs" @change="handdleChange">
    <template v-for="(item, name, index) in $slots" :key="index" v-slot:[name]="scope">
      <slot :name="name" v-if="!name.startsWith('tab-')" v-bind="scope"></slot>
    </template>
    <van-tab :ref="(el) => { if (el) VanTabRefs[index] = el }" v-for="(item, index) in listData.list" v-bind="tabAttrs"
      :disabled="item[dictConfig.format.disabled]" :name="item[dictConfig.format.value]"
      :key="`tab-${index}-${item[dictConfig.format.value]}`" :title="item[dictConfig.format.label]">
      <template v-for="(slotInfo, processedName, index) in processedTabSlots" v-slot:[processedName]="scope">
        <!-- 渲染原始插槽内容，并透传 scope -->
        <slot :key="index" :name="slotInfo.originalName" v-bind="scope"></slot>
      </template>
      <template #default="scope">
        <slot :key="`tab-${index}-${item[dictConfig.format.value]}`" :name="item[dictConfig.format.value]"
          v-bind="scope"></slot>
      </template>
    </van-tab>
  </van-tabs>
</template>
