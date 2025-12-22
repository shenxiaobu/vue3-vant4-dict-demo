<script setup>
defineOptions({
  name: "DictDynamicComponentsDemo"
})

import { ref } from "vue"
import { Icon as VanIcon, Tag as VanTag } from "vant"

const componentList1 = ref([
  {
    compName: "dict-field",
    isFormData: true,
    fieldName: "name",
    props: {
      label: "姓名(常规rules校验方法)",
      maskType: "name",
      rules: [
        { required: true, message: '请输入姓名' },
        { pattern: /^[\u4e00-\u9fa5]+(·[\u4e00-\u9fa5]+)*$/, message: '请输入正确的姓名' }
      ]
    }
  },
  {
    compName: "dict-select",
    isFormData: true,
    fieldName: "sex",
    props: {
      label: "性别(插槽title)",
      dictType: "SEX",
      rules: [
        { required: true, message: '请选择性别' },
      ],
      slotList: [
        {
          slotName: "picker-title",
          render: (h) => {
            return h("h4",
              {
                style: {
                  display: "flex",       // 横向排列子元素
                  alignItems: "center",  // 垂直居中对齐
                  gap: "8px",            // 图标和文本之间的间距
                  margin: "0",           // 清除默认margin（可选）
                  padding: "0"           // 清除默认padding（可选）
                }
              },
              [
                h(VanIcon, { name: 'star-o' }),  // 左边的图标
                "选择性别"                       // 右边的文本
              ]
            )
          }
        }
      ]
    },
  },
  {
    compName: "dict-cascader",
    isFormData: true,
    fieldName: "area",
    props: {
      label: "籍贯(插槽option)赋值",
      modelValue: "2",
      dictType: "COUNTRY",
      slotList: [
        {
          slotName: "cascader-options-top",
          // render: "<div :class=\"{ active: tabIndex === 1, 'text-danger': tabIndex === 2 }\">{{tabIndex + 1}}</div>"
          render: "<div :class=\"['active', tabIndex === 1 ? 'index2' : tabIndex === 2 ? 'index3' : 'index1' ]\">{{tabIndex + 1}}</div>"
        },
        {
          slotName: "cascader-option",
          render: "<span data-v-f5e8132e=\"\" :class=\"['van-tag', option.disabled ? 'van-tag--danger' : 'van-tag--primary' ]\" :disabled=\"option.disabled\">{{option.label}}</span>"
          // render: (h, scope) => {
          //   return h(
          //     VanTag,
          //     {
          //       type: scope.option.disabled ? 'danger' : 'primary', // 动态类型
          //       disabled: scope.option.disabled, // 动态禁用状态
          //       onClick: () => console.log('标签被点击') // 事件监听
          //     },
          //     // 默认插槽需使用函数式 返回 不可直接使用  scope.option.label  否则会卡顿
          //     () => scope.option.label // 动态内容
          //   );
          // }
        }
      ]
    }
  },
  {
    compName: "dict-buttons",
    props: {
      buttonList: [
        {
          text: "重置",
          class: "xioabu",
          actionType: "reset",
          slotList: [
            {
              slotName: "icon",
              render: `我是icon插槽`
            }
          ]
        },
        {
          text: "提交",
          type: "primary",
          actionType: "submit",
        }
      ]
    },
  }
])

const componentList2 = ref([
  {
    compName: "div",
    showRuleType: "compare",
    showRules: [[["${sports}", "includes", "1"]], [["${sports}", "includes", "2"]]],
    props: {
      type: "primary",
      class: "full",
      style: {
        width: "100%",
        marginTop: "10px",
        padding: "0 16px"
      },
      slotList: [
        {
          slotName: "default",
          render: "<span :class=\"['van-tag', 'van-tag--primary' ]\" >喜欢篮球或足球的男孩子真棒</span>"
        }
      ]
    }
  },
  {
    compName: "dict-field",
    isFormData: true,
    fieldName: "name",
    props: {
      label: "姓名",
      name: "name",
      maskType: "name",
      clearable: true,
      required: true,
      rules: [
        { required: true, message: '请输入姓名' },
        { validator: "name", message: '请输入正确的姓名' }
      ],
      modelValue: "",
    }
  },
  {
    compName: "dict-select",
    isFormData: true,
    fieldName: "sex",
    props: {
      label: "性别",
      dictType: "SEX",
      clearable: true,
      required: true,
      rules: [
        { required: true, message: '请选择性别' },
      ],
      modelValue: "",
    }
  },
  {
    compName: "dict-date",
    isFormData: true,
    fieldName: "birthday",
    showRuleType: "validate",
    showRules: "name",
    props: {
      label: "生日(当姓名校验通过时才显示)",
      rules: [
        { required: true, message: '请选择生日' },
      ],
      modelValue: "",
    }
  },
  {
    compName: "dict-multiple-select",
    isFormData: true,
    fieldName: "sports",
    showRuleType: "compare",
    showRules: [[["${sex}", "===", "1"]]],
    validatorRuleType: "compare",
    props: {
      label: "喜欢的运动(性别为男时才显示)",
      dictType: "SPORTS",
      rules: [
        { required: true, message: '请选择喜欢的运动' },
        { validator: [[["${sports}", "includes", "1"]], [["${sports}", "includes", "2"]]], message: '您必须喜欢篮球或者足球', trigger: "onChange" }
      ],
      modelValue: [],
    }
  },
  {
    compName: "dict-multiple-select",
    isFormData: true,
    fieldName: "fruits",
    showRuleType: "compare",
    showRules: [[["${sex}", "===", "2"]]],
    validatorRuleType: "compare",
    props: {
      label: "喜欢的水果(性别为女时才显示)",
      dictType: "FRUITS",
      rules: [
        { required: true, message: '请选择喜欢的水果' },
        { validator: [[["${fruits}", "includes", "1"], ["${fruits}", "includes", "2"]]], message: '您必须喜欢西瓜和草莓', trigger: "onChange" }
      ],
      modelValue: [],
    }
  },

  {
    compName: "van-tag",
    showRuleType: "compare",
    showRules: [[["${fruits}", "includes", "1"], ["${fruits}", "includes", "2"]]],
    props: {
      type: "warning",
      slotList: [
        {
          slotName: "default",
          render: "即喜欢草莓，又喜欢西瓜, 你肯定很漂亮！{{fruits.includes('3') ? 'wow，没想到您喜欢莲雾，真的是太棒了！' : ''}}"
        }
      ]
    }
  },
  {
    compName: "dict-cascader",
    isFormData: true,
    fieldName: "city",
    showRuleType: "validate",
    showRules: ["name", "birthday"],
    validatorRuleType: "1||2",
    props: {
      label: "籍贯(姓名和生日都校验通过时显示)(选诏安或南诏时通过验证)",
      disabled: false,
      dictType: "COUNTRY",
      rules: [
        { required: true, message: '请选择籍贯' },
        {
          validator: [
            {
              type: "compare",
              rules: [[["${city}", "===", "2"]]]
            },
            {
              type: "calculate",
              rules: [[[["${city}", "*", 3], "==", 15]]] // 运算方式的校验 会把 city转为数字 判断乘以 3 是否 == 15 
            }
          ], message: '请选择正确的籍贯', trigger: "onChange"
        }
      ],
      modelValue: "",
      slotList: [
        {
          slotName: "cascader-option",
          render: "<span data-v-f5e8132e=\"\" :class=\"['van-tag', option.disabled ? 'van-tag--danger' : 'van-tag--primary' ]\" :disabled=\"option.disabled\">{{option.label}}</span>"
        }
      ],
    }
  },
  {
    compName: "dict-field",
    isFormData: true,
    fieldName: "phone",
    props: {
      label: "手机号",
      placeholder: "请输入",
      maskType: "mobile",
      clearable: true,
      required: true,
      rules: [
        { required: true, message: '请输入手机号' },
        { validator: "mobile", message: '请输入正确的手机号' }
      ],
      modelValue: "",
    }
  },
  {
    compName: "dict-field",
    isFormData: true,
    fieldName: "email",
    showRuleType: "1||2",
    showRules: [
      {
        type: "validate",
        rules: "name"
      },
      {
        type: "validate",
        rules: "phone"
      }
    ],
    props: {
      label: "邮箱(姓名或手机号校验成功时显示)",
      placeholder: "请输入",
      maskType: "email",
      clearable: true,
      required: true,
      rules: [
        { required: true, message: '请输入邮箱' },
        { validator: "email", message: '请输入正确的邮箱' }
      ],
      modelValue: "",
    }
  },
  {
    compName: "dict-buttons",
    props: {
      col: 2,
      buttonList: [
        {
          text: "重置",
          class: "xioabu",
          actionType: "reset",
        },
        {
          text: "提交",
          type: "primary",
          actionType: "submit",
        }
      ]
    },
  }
])

const formData = ref({
  name: "爆米花",
  sex: "1",
})

const componentList3 = ref([
  {
    compName: "dict-field",
    fieldName: "name",
    isFormData: true,
    props: {
      label: "姓名",
      modelValue: "",
      maskType: "name",
      rules: [
        { required: true, message: '请输入姓名' },
        { validator: "name", message: '请输入正确的姓名' }
      ]
    }
  },
  {
    compName: "dict-select",
    fieldName: "sex",
    isFormData: true,
    props: {
      label: "性别",
      modelValue: "",
      dictType: "SEX",
      rules: [
        { required: true, message: '请选择性别' },
      ]
    }
  },
  {
    compName: "dict-buttons",
    props: {
      col: 2,
      buttonList: [
        {
          text: "重置",
          class: "xioabu",
          actionType: "reset",
        },
        {
          text: "提交",
          type: "primary",
          actionType: "submit",
        }
      ]
    },
  }
])

const handlePass = (fromData) => {
  alert(JSON.stringify(fromData))
}

const handleFail = (errors) => {
  console.log(errors)
}
</script>
<template>
  <div class="dict-dynamic-components-demo">
    <div class="title">开发者写法</div>
    <dict-dynamic-components class="hahaha" :componentList="componentList1" label-align="top" input-align="left"
      error-message-align="left" @pass="handlePass"></dict-dynamic-components>
    <div class="title">配置显示及校验</div>
    <dict-dynamic-components :componentList="componentList2" :disabled="false" label-align="top" input-align="left"
      error-message-align="left" @pass="handlePass" @fail="handleFail"></dict-dynamic-components>

    <div class="title">绑定v-model</div>
    <dict-dynamic-components v-model="formData" :componentList="componentList3" :disabled="false" label-align="top"
      input-align="left" error-message-align="left" @pass="handlePass" @fail="handleFail"></dict-dynamic-components>
  </div>
</template>
<style scoped lang="less">
.dict-dynamic-components-demo {
  padding: 12px 0;

  .title {
    margin: 0 12px;
  }
}
</style>