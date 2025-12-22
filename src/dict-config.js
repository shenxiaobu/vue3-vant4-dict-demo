import { commonApi } from './api'
import localDictCodes from './assets/data/dict'

export default {
  getDictCodeApi: commonApi.getDictCodeApi,
  localDictCodes,
  dictDataKey: 'vue3-vant4-dict-doc-dictData',
  versionKey: 'vue3-vant4-dict-doc-version',
  autoRegisterComponent: true,
  dynamicComponentsConfig: {
    isShowLabelColon: true,
  },
  // .. 更多详细配置请阅读文档
}
