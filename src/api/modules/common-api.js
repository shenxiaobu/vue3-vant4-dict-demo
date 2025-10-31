export function getDictCodeApi(options) {
  console.log('🚀 ~ file: common-api.js ~ line 3 ~ getDictCodeApi ~ options', options)
  var promise = new Promise(function (resolve) {
    const dictData = {
      PERSON_TAG: [
        {
          type: 'success',
          value: '0',
          label: '可爱',
        },
        {
          type: 'info',
          value: '1',
          label: '大方',
        },
        {
          type: 'warning',
          value: '2',
          label: '善良',
        },
        {
          type: 'danger',
          value: '3',
          label: '上进',
        },
        {
          type: 'danger',
          value: '4',
          label: '勤劳',
        },
        {
          type: 'danger',
          value: '5',
          label: '诚实',
        },
        {
          value: '6',
          label: '慈祥',
        },
      ],
      COLORS: [
        {
          value: '0',
          label: '红',
          type: 'danger',
        },
        {
          value: '1',
          label: '绿',
        },
        {
          value: '2',
          label: '蓝',
        },
      ],
      SEX: [
        {
          value: '0',
          label: '男',
        },
        {
          value: '1',
          label: '女',
        },
        {
          value: '2',
          label: '未知',
          vanDisabled: true,
        },
      ],
      FRUITS: [
        {
          value: '1',
          label: '西瓜',
        },
        {
          value: '2',
          label: '草莓',
        },
        {
          value: '3',
          label: '莲雾',
        },
        {
          value: '4',
          label: '荔枝',
        },
        {
          value: '5',
          label: '青梅',
        },
        {
          value: '6',
          label: '芒果',
        },
        {
          value: '7',
          label: '火龙果',
        },
        {
          value: '8',
          label: '山竹',
        },
        {
          value: '9',
          label: '橙子',
        },
        {
          value: '10',
          label: '人参果',
        },
      ],
      SPORTS: [
        {
          value: '1',
          label: '篮球',
        },
        {
          value: '2',
          label: '足球',
          vanDisabled: 1,
        },
        {
          value: '3',
          label: '乒乓球',
        },
        {
          value: '4',
          label: '羽毛球',
        },
        {
          value: '5',
          label: '网球',
        },
        {
          value: '6',
          label: '保龄球',
        },
        {
          value: '7',
          label: '水球',
        },
        {
          value: '8',
          label: '台球',
        },
        {
          value: '9',
          label: '跑步',
        },
        {
          value: '10',
          label: '游泳',
        },
      ],
      AREA: [
        {
          id: '35060000', // 树形数据 的id 字段 可配置 treeSetting.idField 字段修改  此字段用于 将一维数组转化为树形结构的依据
          parentId: '0', // 树形数据的 父级id 字段 可配置 treeSetting.parentIdField 字段修改 此字段用于 将一维数组转化为树形结构的依据
          value: '1', // 树形数据 的value 字段 可配置 format.value 字段修改 如果与 一维数组的value字段不一致时，那可以配置 treeSetting.valueField 字段修改
          label: '漳州市', // 树形数据 的label 字段 可配置 format.label 字段修改 如果与 一维数组的label字段不一致时，那可以配置 treeSetting.labelField 字段修改
        },
        {
          id: '35062400',
          parentId: '35060000',
          value: '2',
          label: '诏安县',
        },
        {
          id: '35062401',
          parentId: '35062400',
          value: '3',
          label: '太平镇',
          disabled: true,
        },
        {
          id: '35062402',
          parentId: '35062400',
          value: '4',
          label: '金星乡',
        },
        {
          id: '35062403',
          parentId: '35062400',
          value: '5',
          label: '南诏镇',
        },
        {
          id: '35062404',
          parentId: '35062400',
          value: '6',
          label: '霞葛镇',
        },
        {
          id: '35062300',
          parentId: '35060000',
          value: '7',
          label: '云霄县',
        },
        {
          id: '35062301',
          parentId: '35062300',
          value: '8',
          label: '列屿镇',
        },
        {
          id: '35062302',
          parentId: '35062300',
          value: '9',
          label: '陈岱镇',
        },
        {
          id: '35062303',
          parentId: '35062300',
          value: '10',
          label: '云陵镇',
        },
        {
          id: '35062304',
          parentId: '35062300',
          value: '11',
          label: '火田镇',
        },
      ],
    }

    let codeData = {}
    if (options && options.dictType) {
      const typeList = options.dictType.split(',')
      for (let i = 0; i < typeList.length; i++) {
        const type = typeList[i]
        codeData[type] = dictData[type]
      }
    } else {
      codeData = dictData
    }
    const data = {
      code: 0,
      data: {
        dictData: codeData,
        version: '5.2.0',
      },
      message: '成功',
      timestamp: new Date().getTime(),
      type: 'info',
    }
    setTimeout(() => {
      console.log(data.data)
      resolve(data.data)
    }, 10000)
  })
  return promise
}

//获取全局配置  包含版本号
export function getGlobalConfigApi() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ version: '5.2.0' })
    }, 0)
  })
}
