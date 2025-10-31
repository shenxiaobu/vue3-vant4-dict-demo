<script setup>
defineOptions({
  name: "DictFunctionsDemo"
})
import {
  getDictConfig, getDictConfigByKey, getDictData, getDictDataByKey, getLabelByCode,
  getLabelByCodes, getCodeByLabel, getCodeByLabels, getDictObjByDictTypes, getItemByCode,
  getTreeLabelByCode, getTreeLabelByCodes, getTreeCodeByLabel, getTreeCodeByLabels,
  mask, maskAddress, maskIdCard, maskName, maskPhone, desensitization, formatDate, listToTree,
  getTreeItemByCode, getTreeItemByLabel, getTreePathByValue,
  getLabelByCodeFilter, getLabelByCodesFilter, getCodeByLabelFilter, getCodeByLabelsFilter,
  getTreeLabelByCodeFilter, getTreeLabelByCodesFilter, getTreeCodeByLabelFilter, getTreeCodeByLabelsFilter
} from "@/lib/vue3-vant4-dict";

const handleGetDictConfig = () => {
  console.log(getDictConfig());
};

const handleGetDictConfigByKey = () => {
  console.log(getDictConfigByKey("version"));
};

const handleGetDictData = () => {
  console.log(getDictData());
};

const handleGetDictDataByKey = () => {
  console.log(getDictDataByKey("PERSON_TAG"));
};

const handleGetLabelByCode = async () => {
  const data = await getLabelByCode("1", "PERSON_TAG")
  console.log(data);
};

const handleGetLabelByCodes = async () => {
  const data = await getLabelByCodes("1,2,3", "PERSON_TAG")
  console.log(data);
};

const handleGetCodeByLabel = async () => {
  const data = await getCodeByLabel("大方", "PERSON_TAG")
  console.log(data);
};

const handleGetCodeByLabels = async () => {
  const data = await getCodeByLabels("大方,善良,上进", "PERSON_TAG")
  console.log(data);
};

const handleGetDictObjByDictTypes = async () => {
  const data = await getDictObjByDictTypes("SEX,PERSON_TAG")
  console.log(data)
};

const handleGetItemByCode = async () => {
  const data = await getItemByCode("1", "PERSON_TAG")
  console.log(data)
};

const handleGetTreeLabelByCode = async () => {
  const data = await getTreeLabelByCode("2", "COUNTRY")
  console.log(data)
};

const handleGetTreeLabelByCodes = async () => {
  const data = await getTreeLabelByCodes("1,2", "COUNTRY")
  console.log(data)
};

const handleGetTreeCodeByLabel = async () => {
  const data = await getTreeCodeByLabel("漳州市", "COUNTRY")
  console.log(data)
};

const handleGetTreeCodeByLabels = async () => {
  const data = await getTreeCodeByLabels("漳州市,诏安县", "COUNTRY")
  console.log(data)
};

const handleMask = () => {
  const data = mask("520978784511314", { start: 3, end: 4, middle: 3, symbol: 'X' })
  console.log(data)
};

const handleMaskAddress = () => {
  const data = maskAddress("福建省漳州市诏安县南诏镇")
  console.log(data)
};

const handleMaskIdCard = () => {
  const data = maskIdCard("350624199501051314")
  console.log(data)
};

const handleMaskName = () => {
  const data = maskName("欧阳明月")
  console.log(data)
};

const handleMaskPhone = () => {
  const data = maskPhone("15812345678")
  console.log(data)
};

const handleDesensitization = () => {
  const data = desensitization("15812345678", { maskType: "mobile" })
  console.log(data)
};

const handleListToTree = async () => {
  const dictData = await getDictObjByDictTypes("COUNTRY")
  const list = dictData["COUNTRY"]
  const data = listToTree(list)
  console.log(data)
}

const handleGetTreeItemByCode = async () => {
  const dictData = await getDictObjByDictTypes("COUNTRY")
  const list = dictData["COUNTRY"]
  const data = getTreeItemByCode("35062401", list)
  console.log(data)
}

const handleGetTreeItemByLabel = async () => {
  const dictData = await getDictObjByDictTypes("COUNTRY")
  const list = dictData["COUNTRY"]
  const data = getTreeItemByLabel("太平镇", list)
  console.log(data)
}

const handleGetTreePathByValue = async () => {
  const dictData = await getDictObjByDictTypes("COUNTRY")
  const list = dictData["COUNTRY"]
  const treeList = listToTree(list)
  const data = getTreePathByValue("2", treeList)
  console.log(data)
}
</script>
<template>
  <div class="functions-demo">
    <div class="title">获取配置</div>
    <van-button type="primary" size="small" @click="handleGetDictConfig">getDictConfig</van-button>
    <van-button type="primary" size="small" @click="handleGetDictConfigByKey">getDictConfigByKey</van-button>
    <div class="title">获取缓存中的字典数据</div>
    <van-button type="primary" size="small" @click="handleGetDictData">getDictData</van-button>
    <van-button type="primary" size="small" @click="handleGetDictDataByKey">getDictDataByKey</van-button>
    <div class="title">根据字典类型和值获取对应label</div>
    <van-button type="primary" size="small" @click="handleGetLabelByCode">getLabelByCode</van-button>
    <van-button type="primary" size="small" @click="handleGetLabelByCodes">getLabelByCodes</van-button>
    <div class="title">根据字典类型和label获取对应value</div>
    <van-button type="primary" size="small" @click="handleGetCodeByLabel">getCodeByLabel</van-button>
    <van-button type="primary" size="small" @click="handleGetCodeByLabels">getCodeByLabels</van-button>
    <div class="title">根据字典类型获取数据</div>
    <van-button type="primary" size="small" @click="handleGetDictObjByDictTypes">getDictObjByDictTypes</van-button>
    <van-button type="primary" size="small" @click="handleGetItemByCode">getItemByCode</van-button>

    <div class="title">根据字典类型和值获取对应label(树形数据)</div>
    <van-button type="primary" size="small" @click="handleGetTreeLabelByCode">getTreeLabelByCode</van-button>
    <van-button type="primary" size="small" @click="handleGetTreeLabelByCodes">getTreeLabelByCodes</van-button>

    <div class="title">根据字典类型和label获取对应value(树形数据)</div>
    <van-button type="primary" size="small" @click="handleGetTreeCodeByLabel">getTreeCodeByLabel</van-button>
    <van-button type="primary" size="small" @click="handleGetTreeCodeByLabels">getTreeCodeByLabels</van-button>

    <div class="title">脱敏</div>
    <van-button type="primary" size="small" @click="handleMask">mask</van-button>
    <van-button type="primary" size="small" @click="handleMaskAddress">maskAddress</van-button>
    <van-button type="primary" size="small" @click="handleMaskIdCard">maskIdCard</van-button>
    <van-button type="primary" size="small" @click="handleMaskName">maskName</van-button>
    <van-button type="primary" size="small" @click="handleMaskPhone">maskPhone</van-button>
    <van-button type="primary" size="small" @click="handleDesensitization">desensitization</van-button>

    <div class="title">日期格式化</div>
    <van-tag>{{ formatDate(19950105, "yyyy-MM-dd") }}</van-tag>
    <van-tag>{{ formatDate(new Date().getTime(), "yyyy-MM-dd") }}</van-tag>
    <van-tag>{{ formatDate("19950105", "yyyy-MM-dd") }}</van-tag>
    <van-tag>{{ formatDate("2025-10-11 12:12:12", "yyyy-MM-dd") }}</van-tag>

    <div class="title">列表转树形</div>
    <van-button type="primary" size="small" @click="handleListToTree">listToTree</van-button>
    <van-button type="primary" size="small" @click="handleGetTreeItemByCode">getTreeItemByCode</van-button>
    <van-button type="primary" size="small" @click="handleGetTreeItemByLabel">getTreeItemByLabel</van-button>
    <van-button type="primary" size="small" @click="handleGetTreePathByValue">getTreePathByValue</van-button>

    <div class="title">页面上可使用的字典方法</div>
    <van-button type="primary" size="small">{{ getLabelByCodeFilter("1", "PERSON_TAG") }}</van-button>
    <van-button type="primary" size="small">{{ getLabelByCodesFilter("1,2", "PERSON_TAG") }}</van-button>
    <van-button type="primary" size="small">{{ getCodeByLabelFilter("大方", "PERSON_TAG") }}</van-button>
    <van-button type="primary" size="small">{{ getCodeByLabelsFilter("大方,善良", "PERSON_TAG") }}</van-button>

    <div class="title">页面上可使用的字典方法(树形数据)</div>
    <van-button type="primary" size="small">{{ getTreeLabelByCodeFilter("1", "COUNTRY") }}</van-button>
    <van-button type="primary" size="small">{{ getTreeLabelByCodesFilter("1,2", "COUNTRY") }}</van-button>
    <van-button type="primary" size="small">{{ getTreeCodeByLabelFilter("漳州市", "COUNTRY") }}</van-button>
    <van-button type="primary" size="small">{{ getTreeCodeByLabelsFilter("漳州市,诏安县", "COUNTRY") }}</van-button>
  </div>
</template>
<style scoped>
.functions-demo {
  padding: 12px;

  .van-button {
    margin-bottom: 12px;

    &+.van-button {
      margin-left: 12px;
    }
  }
}
</style>