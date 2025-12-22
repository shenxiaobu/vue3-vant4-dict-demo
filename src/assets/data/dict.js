export default {
  FRUITS: [
    {
      value: '1',
      label: '西瓜',
      id: '1',
      parentId: '0',
    },
    {
      value: '2',
      label: '草莓',
      id: '2',
      parentId: '0',
    },
    {
      value: '3',
      label: '莲雾',
      id: '2',
      parentId: '0',
    },
    {
      value: '4',
      label: '荔枝',
      id: '2',
      parentId: '0',
    },
    {
      value: '5',
      label: '青梅',
      id: '2',
      parentId: '0',
    },
    {
      value: '6',
      label: '芒果',
      id: '2',
      parentId: '0',
    },
    {
      value: '7',
      label: '火龙果',
      id: '2',
      parentId: '0',
    },
    {
      value: '8',
      label: '山竹',
      id: '2',
      parentId: '0',
    },
    {
      value: '9',
      label: '橙子',
      id: '2',
      parentId: '0',
    },
    {
      value: '10',
      label: '人参果',
      id: '2',
      parentId: '0',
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
  LIST_TYPE: [
    {
      label: '普通模式',
      value: 'normal',
    },
    {
      label: '下拉刷新',
      value: 'pullRefresh',
    },
    {
      label: '搜索模式',
      value: 'search',
    },
    {
      label: '校验模式',
      value: 'validate',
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
      type: 'primary',
    },
    {
      value: '4',
      label: '荔枝',
      disabled: true,
      type: 'primary',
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
  SEX: [
    {
      label: '男',
      value: '1',
    },
    {
      label: '女',
      value: '2',
    },
    {
      label: '未知',
      value: '3',
    },
  ],
  STATUS: [
    {
      label: 'primary',
      value: '1',
      type: 'primary',
    },
    {
      label: 'success',
      value: '2',
      type: 'success',
    },
    {
      label: 'danger',
      value: '3',
      disabled: true,
      type: 'danger',
    },
    {
      label: 'warning',
      value: '4',
      type: 'warning',
    },
    {
      label: 'default',
      value: '5',
      type: 'default',
    },
    {
      label: 'info',
      value: '6',
      type: 'info',
    },
  ],
  AREA: [
    {
      id: 1,
      parentId: 0,
      value: '350000',
      label: '福建省',
    },
    {
      id: 2,
      parentId: 1,
      value: '350600',
      label: '漳州市',
    },
    {
      id: 3,
      parentId: 1,
      value: '350624',
      label: '诏安县',
    },
    {
      id: 3,
      parentId: 1,
      value: '350623',
      label: '云霄县',
    },
  ],
  COUNTRY: [
    {
      id: '35020000', // 树形数据 的id 字段 可配置 treeSetting.idField 字段修改  此字段用于 将一维数组转化为树形结构的依据
      parentId: '0', // 树形数据的 父级id 字段 可配置 treeSetting.parentIdField 字段修改 此字段用于 将一维数组转化为树形结构的依据
      value: '20', // 树形数据 的value 字段 可配置 format.value 字段修改 如果与 一维数组的value字段不一致时，那可以配置 treeSetting.valueField 字段修改
      label: '厦门市', // 树形数据 的label 字段 可配置 format.label 字段修改 如果与 一维数组的label字段不一致时，那可以配置 treeSetting.labelField 字段修改
    },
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
