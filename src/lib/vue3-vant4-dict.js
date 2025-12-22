import { reactive, ref, watch, h, openBlock, createElementBlock, Fragment, createBlock, resolveDynamicComponent, createCommentVNode, useAttrs, toRaw, toRefs, computed, unref, mergeProps, withCtx, renderList, createSlots, nextTick, useSlots, onMounted, normalizeClass, normalizeStyle, createVNode, renderSlot, watchEffect, inject, isRef, withModifiers, withDirectives, vShow, normalizeProps, createElementVNode, toDisplayString, createTextVNode, guardReactiveProps } from "vue";
import { Form, Cell as Cell$1, ActionSheet as ActionSheet$1, Button as Button$1, Field as Field$1, Icon, Calendar as Calendar$1, showToast, Popup, Cascader as Cascader$1, CheckboxGroup, Checkbox as Checkbox$1, DatePicker as DatePicker$1, TimePicker, PickerGroup, DropdownItem as DropdownItem$1, DropdownMenu, PullRefresh, List as List$1, Empty, Search, CellGroup, Popover as Popover$1, RadioGroup, Radio as Radio$1, Picker, Tabs as Tabs$1, Tab, Tag as Tag$1 } from "vant";
import { FORM_KEY } from "vant/es/utils";
const validatorMap = {
  // 手机号（11位数字，以1开头）
  mobile: (e) => e == null || e === "" ? !0 : /^1\d{10}$/.test(e),
  // 邮箱（标准格式，支持字母、数字、下划线及域名）
  email: (e) => e == null || e === "" ? !0 : /^[\w.-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/.test(e),
  // 中文姓名（支持少数民族“·”，2-20字符）
  name: (e) => e == null || e === "" ? !0 : /^[\u4e00-\u9fa5]+(·[\u4e00-\u9fa5]+)*$/.test(e) && e.length >= 2 && e.length <= 20,
  // 身份证号（18位，最后一位支持X/x）
  idCard: (e) => {
    if (e == null || e === "")
      return !0;
    if (!/^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/.test(e))
      return !1;
    const s = "10X98765432", t = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
    let n = 0;
    for (let l = 0; l < 17; l++)
      n += parseInt(e[l]) * t[l];
    return s[n % 11].toUpperCase() === e[17].toUpperCase();
  },
  // 密码（简单强度：6-20位，字母+数字）
  passwordSimple: (e) => e == null || e === "" ? !0 : /^(?=.*[A-Za-z])(?=.*\d).{6,20}$/.test(e),
  // 密码（强强度：8-20位，大小写字母+数字+特殊字符）
  passwordStrong: (e) => e == null || e === "" ? !0 : /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}:"<>?,.\/;'\[\]])[A-Za-z\d!@#$%^&*()_+{}:"<>?,.\/;'\[\]]{8,20}$/.test(e),
  // 纯数字（支持正负整数、小数）
  number: (e) => e == null || e === "" ? !0 : /^[-+]?(\d+(\.\d*)?|\.\d+)$/.test(e),
  // 整数（支持正负，不包含小数）
  integer: (e) => e == null || e === "" ? !0 : /^[-+]?\d+$/.test(e),
  // 正整数（大于0的整数）
  positiveInteger: (e) => e == null || e === "" ? !0 : /^[1-9]\d*$/.test(e),
  // 金额（最多两位小数，正数）
  amount: (e) => e == null || e === "" ? !0 : /^(0|([1-9]\d*))(\.\d{1,2})?$/.test(e),
  // 日期（YYYY-MM-DD格式，简单校验月份和日期范围）
  date: (e) => {
    if (e == null || e === "")
      return !0;
    if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(e))
      return !1;
    const [s, t, n] = e.split("-").map(Number), a = new Date(s, t - 1, n);
    return a.getFullYear() === s && a.getMonth() + 1 === t && a.getDate() === n;
  },
  // 邮政编码（中国6位数字）
  postalCode: (e) => e == null || e === "" ? !0 : /^[1-9]\d{5}$/.test(e),
  // 固定电话（带区号，如010-12345678或(010)12345678）
  landline: (e) => e == null || e === "" ? !0 : /^(0\d{2,3}-|\(0\d{2,3}\))?[1-9]\d{7,8}$/.test(e),
  // 银行卡号（16-19位数字）
  bankCard: (e) => e == null || e === "" ? !0 : /^[1-9]\d{15,18}$/.test(e),
  // URL（支持http/https/ftp，含域名和路径）
  url: (e) => e == null || e === "" ? !0 : /^(https?:\/\/|ftp:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w.-]*)*\/?$/i.test(e),
  // 纯中文（不含其他字符）
  chinese: (e) => e == null || e === "" ? !0 : /^[\u4e00-\u9fa5]+$/.test(e),
  // 纯字母（大小写均可）
  letter: (e) => e == null || e === "" ? !0 : /^[A-Za-z]+$/.test(e),
  // 字母或数字（不含特殊字符）
  letterOrNumber: (e) => e == null || e === "" ? !0 : /^[A-Za-z0-9]+$/.test(e)
}, formatDictData = (e, r, s, t) => {
  const n = {};
  for (const a in e)
    n[a] = r(e[a]).map((l) => ({
      ...l,
      [t]: s(l) || !!l[t]
    }));
  return n;
}, isDef = (e) => e != null;
function sortComponentsByIdDependencies(e) {
  const r = (N) => {
    const k = /* @__PURE__ */ new Set(), L = /\$\{(\w+)\}/g;
    let x;
    for (; (x = L.exec(N)) !== null; )
      k.add(x[1]);
    return Array.from(k);
  }, s = (N) => {
    const k = /* @__PURE__ */ new Set(), L = (x) => {
      typeof x == "string" ? r(x).forEach((U) => k.add(U)) : Array.isArray(x) ? x.forEach(L) : x && typeof x == "object" && Object.values(x).forEach(L);
    };
    return L(N), Array.from(k);
  }, t = (N) => {
    const { showRuleType: k, showRules: L } = N, x = /* @__PURE__ */ new Set();
    return L == null ? [] : (k === "validate" ? typeof L == "string" ? x.add(L) : Array.isArray(L) && L.forEach((U) => {
      typeof U == "string" && x.add(U);
    }) : ["compare", "calculate", ""].includes(k) ? s(L).forEach((U) => x.add(U)) : typeof k == "string" && Array.isArray(L) && L.forEach((U) => {
      U && typeof U == "object" && "rules" in U && s(U.rules).forEach((le) => x.add(le));
    }), Array.from(x));
  }, n = (N) => {
    const { validatorRuleType: k, props: L } = N, x = /* @__PURE__ */ new Set();
    return L != null && L.rules ? (L.rules.forEach((U) => {
      if (!(U != null && U.validator))
        return;
      const le = U.validator;
      le != null && (["compare", "calculate", "", void 0].includes(k) ? s(le).forEach((J) => x.add(J)) : typeof k == "string" && Array.isArray(le) && le.forEach((J) => {
        J && typeof J == "object" && "rules" in J && s(J.rules).forEach((j) => x.add(j));
      }));
    }), Array.from(x)) : [];
  }, a = /* @__PURE__ */ new Map();
  e.forEach((N) => {
    N.fieldName && N.id && a.set(N.fieldName, N.id);
  });
  const l = e.map((N) => {
    const k = t(N), L = n(N), U = [.../* @__PURE__ */ new Set([...k, ...L])].map((le) => a.get(le)).filter((le) => le !== void 0 && e.some((J) => J.id === le));
    return {
      id: N.id,
      component: N,
      depsIds: U
      // 该组件id依赖的其他id数组
    };
  }), c = new Set(l.map((N) => N.id)), i = /* @__PURE__ */ new Map();
  l.forEach(({ id: N }, k) => {
    i.set(N, k);
  });
  const u = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  c.forEach((N) => {
    u.set(N, []), f.set(N, 0);
  }), l.forEach(({ id: N, depsIds: k }) => {
    k.forEach((L) => {
      u.get(L).push(N), f.set(N, f.get(N) + 1);
    });
  });
  const y = [...c].filter((N) => f.get(N) === 0).sort((N, k) => i.get(N) - i.get(k)), O = [];
  for (; y.length > 0; ) {
    const N = y.shift();
    O.push(N), u.get(N).forEach((k) => {
      if (f.set(k, f.get(k) - 1), f.get(k) === 0) {
        const L = y.findIndex((x) => i.get(x) > i.get(k));
        L === -1 ? y.push(k) : y.splice(L, 0, k);
      }
    });
  }
  const _ = [...c].filter((N) => !O.includes(N));
  _.sort((N, k) => i.get(N) - i.get(k)), O.push(..._);
  const p = new Map(e.map((N) => [N.id, N]));
  return O.map((N) => p.get(N));
}
const state = reactive({
  needImportStyles: [],
  dictConfig: {
    getLoginStatusFunc: () => !0
  },
  // 字典配置
  dictCodes: {},
  // 字典数据
  isGettingDictTypes: [],
  //正在请求字典类型数组 防止多个请求
  isGettingAllDictTypes: !1,
  //正在请求所有字典数据
  unfindDictTypes: []
  //防止重复请求没有的字典数据
}), mutations = {
  ADD_NEED_IMPORT_STYLES(e) {
    state.needImportStyles.includes(e) || state.needImportStyles.push(e);
  },
  //设置字典配置
  SET_DICT_SETTING(e) {
    state.dictConfig = e;
  },
  //设置字典数据值
  SET_DICT_CODES(e) {
    state.dictCodes = e;
  },
  //添加正在请求的字典类型字段
  ADD_IS_GETTING_DICT_TYPES(e) {
    const s = [...e.split(","), ...state.isGettingDictTypes], t = new Set(s);
    state.isGettingDictTypes = Array.from(t);
  },
  //去除正在请求的字典类型字段
  REMOVE_IS_GETTING_DICT_TYPES(e) {
    const r = e.split(","), s = [...new Set(state.isGettingDictTypes)].filter(
      (t) => !new Set(r).has(t)
    );
    state.isGettingDictTypes = Array.from(s);
  },
  //设置是否正在请求所有字典数据
  SETTING_ISGETTING_ALL_DICT_TYPES(e) {
    state.isGettingAllDictTypes = e;
  },
  //添加找不到的字典类型字段
  ADD_UNFIND_DICT_TYPES(e) {
    const s = [...e.split(","), ...state.unfindDictTypes], t = new Set(s);
    state.unfindDictTypes = Array.from(t);
  },
  //去除找不到的字典类型字段
  REMOVE_UNFIND_DICT_TYPES(e) {
    const r = e.split(","), s = [...new Set(state.unfindDictTypes)].filter(
      (t) => !new Set(r).has(t)
    );
    state.unfindDictTypes = Array.from(s);
  }
}, actions = {
  getDictDataObj(e) {
    return new Promise((r, s) => {
      if (!e)
        return;
      const {
        getLoginStatusFunc: t,
        storage: n,
        dictDataKey: a,
        getDictCodeApi: l,
        usuallyGetDictTypes: c,
        formatterRequest: i,
        query: u,
        versionKey: f,
        format: y,
        localDictCodes: O,
        formatterDictList: _,
        formatterDictVersion: p,
        isGetAll: N,
        filterDataFun: k,
        disabledDataFun: L
      } = state.dictConfig;
      if (!t()) {
        s("请先登录");
        return;
      }
      const x = state.dictCodes || O;
      if (!x[e] || x[e].length === 0) {
        if (state.isGettingDictTypes.includes(e) || state.isGettingAllDictTypes)
          return;
        if (mutations.ADD_IS_GETTING_DICT_TYPES(e), state.unfindDictTypes.includes(e)) {
          s(`不存在类型为：${e} 的字典字段，请确认后再填写`);
          return;
        }
        mutations.ADD_UNFIND_DICT_TYPES(e), l(i(u, e)).then((U) => {
          mutations.REMOVE_IS_GETTING_DICT_TYPES(e);
          const le = p(U), J = n.getItem(f);
          if (le !== J) {
            let j = "";
            if (N)
              j = "", mutations.SETTING_ISGETTING_ALL_DICT_TYPES(!0);
            else {
              if (c) {
                const te = Object.keys(x), z = c.split(","), H = Object.keys(O), S = te.filter((G) => !H.includes(G)), m = z.filter((G) => H.includes(G) ? (console.warn(`注意：usuallyGetDictTypes配置与本地字典配置的字典类型${G}冲突`), !1) : !0), v = S.concat(m);
                v.push(e), j = Array.from(new Set(v)).join(",");
              } else {
                const te = Object.keys(x), z = Object.keys(O), H = te.filter((m) => !z.includes(m));
                H.push(e), j = Array.from(new Set(H)).join(",");
              }
              mutations.ADD_IS_GETTING_DICT_TYPES(j);
            }
            l(i(u, j)).then(
              (te) => {
                const z = _(
                  te,
                  e
                );
                if (!(z[e] && z[e].length > 0)) {
                  s(
                    `不存在类型为：${e} 的字典字段，请确认后再填写`
                  );
                  return;
                }
                mutations.REMOVE_UNFIND_DICT_TYPES(e);
                const H = p(te), S = Object.assign(
                  JSON.parse(JSON.stringify(O)),
                  z
                ), m = formatDictData(S, k, L, y == null ? void 0 : y.disabled);
                n.setItem(a, JSON.stringify(m)), n.setItem(f, H), mutations.SET_DICT_CODES(m), r(state.dictCodes), state.isGettingAllDictTypes ? mutations.SETTING_ISGETTING_ALL_DICT_TYPES(!1) : mutations.REMOVE_IS_GETTING_DICT_TYPES(j);
              }
            );
          } else {
            const j = _(
              U,
              e
            );
            if (!(j[e] && j[e].length > 0)) {
              s(`不存在类型为：${e} 的字典字段，请确认后再填写`);
              return;
            }
            mutations.REMOVE_UNFIND_DICT_TYPES(e);
            const te = state.dictCodes || O, z = formatDictData(j, k, L, y == null ? void 0 : y.disabled);
            Object.assign(te, z), n.setItem(a, JSON.stringify(te)), mutations.SET_DICT_CODES(te), r(state.dictCodes);
          }
        });
      } else
        mutations.REMOVE_UNFIND_DICT_TYPES(e), mutations.SET_DICT_CODES(x), r(state.dictCodes);
    });
  }
}, store = {
  state,
  mutations,
  actions
}, _hoisted_1$g = ["innerHTML"], _sfc_main$u = /* @__PURE__ */ Object.assign({
  name: "DictRenderSlot",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    formData: {
      type: Object,
      default: () => ({})
    },
    render: {
      type: [Function, String],
      required: !0,
      default: () => ""
    },
    scope: {
      type: Object,
      default: () => ({})
    }
  },
  setup(e) {
    const r = e, s = ref(null), t = ref(""), n = (u, f) => {
      try {
        const y = Object.keys(f), O = y.join(", ");
        return new Function(O, `return (${u});`)(...y.map((p) => f[p]));
      } catch (y) {
        return console.error(`表达式执行错误: ${u}`, y), "";
      }
    }, a = (u) => typeof u == "string" ? u : Array.isArray(u) ? u.map((f) => a(f)).filter(Boolean).join(" ") : typeof u == "object" && u !== null ? Object.entries(u).filter(([f, y]) => !!y).map(([f]) => f).join(" ") : "", l = (u, f) => {
      const O = new DOMParser().parseFromString(u, "text/html"), _ = O.getElementsByTagName("*");
      return Array.from(_).forEach((p) => {
        Array.from(p.attributes).forEach((N) => {
          let k;
          if (N.name.startsWith(":"))
            k = N.name.slice(1);
          else if (N.name.startsWith("v-bind:"))
            k = N.name.slice(7);
          else
            return;
          const L = N.value;
          let x;
          try {
            x = n(L, f);
          } catch (U) {
            console.error(`v-bind表达式错误: ${L}`, U), x = "";
          }
          if (x == null)
            p.removeAttribute(k);
          else {
            const U = k === "class" ? a(x) : String(x);
            p.setAttribute(k, U);
          }
          p.removeAttribute(N.name);
        });
      }), O.body.innerHTML;
    }, c = (u, f) => u.replace(/\{\{\s*([\s\S]+?)\s*\}\}/g, (y, O) => n(O, f)), i = (u, f) => {
      const y = c(u, f);
      return l(y, f);
    };
    return watch(
      () => [r.render, r.scope, r.formData],
      () => {
        const u = Object.assign({}, r.formData, r.scope);
        typeof r.render == "string" ? (t.value = i(r.render, u), s.value = null) : (t.value = "", s.value = r.render(h, u));
      },
      {
        immediate: !0,
        deep: !0
      }
    ), (u, f) => typeof e.render == "string" ? (openBlock(), createElementBlock("div", {
      key: 0,
      innerHTML: t.value
    }, null, 8, _hoisted_1$g)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
      s.value ? (openBlock(), createBlock(resolveDynamicComponent(s.value), { key: 0 })) : createCommentVNode("", !0)
    ], 64));
  }
}), getSafe = (e, r = {}) => e ?? r, GetDictConfig = () => getSafe(store.state.dictConfig), GetDictConfigByKey = (e) => GetDictConfig()[e], GetDictData = () => getSafe(store.state.dictCodes), GetDictDataByKey = (e) => GetDictData()[e], GetValidator = () => {
  const e = GetDictConfig();
  return getSafe(e.validator);
}, GetValidatorByKey = (e) => GetValidator()[e];
function ToKebabCase(e) {
  return typeof e != "string" || e.trim() === "" ? "" : e.replace(/[A-Z]/g, "-$&").toLowerCase().replace(/^-/, "").replace(/-+/g, "-");
}
function ToCamelCase(e) {
  return typeof e != "string" || e.trim() === "" ? "" : e.replace(/-+/g, "-").replace(/^-|-$/g, "").replace(/-([a-zA-Z])/g, (r, s) => s.toUpperCase()).replace(/^[A-Z]/, (r) => r.toLowerCase());
}
function parseRegex(e) {
  if (e instanceof RegExp)
    return e;
  if (typeof e != "string")
    throw new Error("正则表达式必须是 RegExp 对象或字符串");
  const r = e.match(/^\/(.*)\/([gimuy]*)$/);
  return r ? new RegExp(r[1], r[2]) : new RegExp(e);
}
function getNestedValue(e, r) {
  let s = e;
  for (const t of r) {
    if (s == null)
      return;
    if (Array.isArray(s)) {
      const n = Number(t);
      if (isNaN(n) || n < 0 || n >= s.length)
        return;
      s = s[n];
    } else if (typeof s == "object")
      s = s[t];
    else
      return;
  }
  return s;
}
function extractField(e, r) {
  if (typeof e == "string" && /^\$\{(.+?)\}$/.test(e)) {
    const t = e.match(/^\$\{(.+?)\}$/)[1].trim().split(".").filter(Boolean);
    let n = getNestedValue(r, t);
    return n ?? "";
  }
  return e;
}
function CheckConditions(e, r) {
  const s = {
    "<": (t, n) => t < n,
    ">": (t, n) => t > n,
    "==": (t, n) => t == n,
    // 松散相等
    "===": (t, n) => t === n,
    // 严格相等
    "!=": (t, n) => t != n,
    "!==": (t, n) => t !== n,
    ">=": (t, n) => t >= n,
    "<=": (t, n) => t <= n,
    // 数组/集合相关
    in: (t, n) => {
      if (!Array.isArray(n))
        throw new Error("运算符 'in' 的目标值必须是数组");
      return n.includes(t);
    },
    "not in": (t, n) => {
      if (!Array.isArray(n))
        throw new Error("运算符 'not in' 的目标值必须是数组");
      return !n.includes(t);
    },
    startsWith: (t, n) => {
      if (typeof t != "string") {
        if (typeof t != "number")
          throw new Error("运算符 'endsWith' 的字段值必须是字符串或数字");
        t = String(t);
      }
      return t.startsWith(n);
    },
    endsWith: (t, n) => {
      if (typeof t != "string") {
        if (typeof t != "number")
          throw new Error("运算符 'endsWith' 的字段值必须是字符串或数字");
        t = String(t);
      }
      return t.endsWith(n);
    },
    // 字符串/数组包含
    includes: (t, n) => {
      if (typeof t != "string" && !Array.isArray(t))
        throw new Error("运算符 'includes' 的字段值必须是字符串或数组");
      return t.includes(n);
    },
    "not includes": (t, n) => {
      if (typeof t != "string" && !Array.isArray(t))
        throw new Error("运算符 'not includes' 的字段值必须是字符串或数组");
      return !t.includes(n);
    },
    // 范围判断（闭区间，[min, max]）
    between: (t, n) => {
      if (!Array.isArray(n) || n.length !== 2)
        throw new Error(
          "运算符 'between' 的目标值必须是 [min, max] 格式的数组"
        );
      const [a, l] = n;
      return t >= a && t <= l;
    },
    // 正则表达式匹配
    regex: (t, n) => parseRegex(n).test(String(t))
  };
  for (const [t, n, a] of e) {
    const l = extractField(t, r);
    if (l === void 0)
      return !1;
    const c = extractField(a, r);
    if (c === void 0)
      return !1;
    const i = s[n];
    if (!i)
      throw new Error(`不支持的运算符: ${n}`);
    if (!i(l, c))
      return !1;
  }
  return !0;
}
function CheckConditionsByOperation(e, r) {
  let s = !0;
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (s = ValidateNestedRule(n, r), !s)
      break;
  }
  return s;
}
function ValidateNestedRule(e, r) {
  var y, O;
  const s = {
    "+": (_, p) => _ + p,
    "-": (_, p) => _ - p,
    "*": (_, p) => _ * p,
    "/": (_, p) => p !== 0 ? _ / p : NaN,
    "%": (_, p) => p !== 0 ? _ % p : NaN,
    "**": (_, p) => _ ** p
  }, t = {
    ">": (_, p) => _ > p,
    "<": (_, p) => _ < p,
    ">=": (_, p) => _ >= p,
    "<=": (_, p) => _ <= p,
    "==": (_, p) => _ == p,
    "!=": (_, p) => _ != p,
    "===": (_, p) => _ === p,
    "!==": (_, p) => _ !== p
  }, n = (_, p) => {
    const N = (k) => {
      if (k instanceof Date)
        return k.getTime();
      if (typeof k == "string" && /^\d{4}[-/]\d{2}[-/]\d{2}(?:\s+\d{2}:\d{2}:\d{2})?$/.test(k)) {
        const x = new Date(k);
        if (!isNaN(x.getTime()))
          return x.getTime();
      }
      return k;
    };
    if (typeof _ == "string" && /^\$\{(.+?)\}$/.test(_)) {
      const L = _.match(/^\$\{(.+?)\}$/)[1].trim().split(".").filter(Boolean);
      let x = getNestedValue(p, L);
      if (x == null)
        return "";
      if (x = N(x), typeof x == "string") {
        const U = x.trim();
        return /^-?\d+(\.\d+)?$/.test(U) ? Number(U) : U;
      }
      return x;
    }
    return typeof _ == "string" && /^-?\d+(\.\d+)?$/.test(_) ? Number(_) : _;
  }, a = (_, p) => {
    var N;
    if (Array.isArray(_)) {
      let k = Array.isArray(_[0]) ? a(_[0], p) : n(_[0], p);
      for (let L = 1; L < _.length; L += 2) {
        const x = _[L], U = _[L + 1], le = Array.isArray(U) ? a(U, p) : n(U, p), J = typeof k == "number" ? k : NaN, j = typeof le == "number" ? le : NaN;
        k = ((N = s[x]) == null ? void 0 : N.call(s, J, j)) ?? NaN;
      }
      return k;
    }
    return n(_, p);
  };
  if (!Array.isArray(e) || e.length < 3)
    return !1;
  const l = e[e.length - 2], c = e[e.length - 1], i = e.slice(0, e.length - 2), u = a(i, r), f = a(c, r);
  return typeof u != "number" || typeof f != "number" ? ((y = t[l]) == null ? void 0 : y.call(t, u, f)) ?? !1 : isNaN(u) || isNaN(f) ? !1 : ((O = t[l]) == null ? void 0 : O.call(t, u, f)) ?? !1;
}
function CalculateLogicalResult(conditions, expression) {
  if (!Array.isArray(conditions))
    throw new TypeError("条件必须是数组");
  if (conditions.forEach((e, r) => {
    if (typeof e != "boolean")
      throw new TypeError(
        `条件数组第${r}个元素必须是布尔值（true/false），当前类型为${typeof e}`
      );
  }), typeof expression != "string")
    throw new TypeError("表达式必须是字符串");
  const originalExpr = expression, exprWithoutSpace = expression.replace(/\s+/g, ""), validCharsRegex = /^[\d&|()]+$/;
  if (!validCharsRegex.test(exprWithoutSpace)) {
    const e = exprWithoutSpace.replace(/[\d&|()]/g, "");
    throw new Error(
      `表达式包含非法字符：${[...new Set(e)].join(
        ", "
      )}，仅允许数字、&&、||、()和空格`
    );
  }
  const invalidOperatorRegex = new RegExp("(^&|&$|(?<!&)&(?!&)|^\\||\\|$|(?<!\\|)\\|(?!\\|)|&&&+|\\|\\|\\|+)");
  if (invalidOperatorRegex.test(exprWithoutSpace))
    throw new Error(
      `表达式运算符错误：仅允许 "&&" 或 "||"，请检查 "${originalExpr}" 中的运算符`
    );
  const bracketStack = [];
  for (const e of exprWithoutSpace)
    if (e === "(")
      bracketStack.push("(");
    else if (e === ")") {
      if (bracketStack.length === 0)
        throw new Error(
          `表达式括号不匹配：存在多余的右括号，原始表达式："${originalExpr}"`
        );
      bracketStack.pop();
    }
  if (bracketStack.length > 0)
    throw new Error(
      `表达式括号不匹配：存在多余的左括号，原始表达式："${originalExpr}"`
    );
  const numberRegex = /\d+/g, numbers = exprWithoutSpace.match(numberRegex) || [];
  if (numbers.forEach((e) => {
    const r = parseInt(e, 10);
    if (r <= 0 || !Number.isInteger(r) || e !== r.toString())
      throw new Error(
        `表达式中的数字必须是正整数（如1、2），不允许0、负数或小数："${e}"`
      );
    if (r > conditions.length)
      throw new Error(
        `数字索引${r}超出范围，条件数组长度为${conditions.length}`
      );
  }), exprWithoutSpace === "")
    throw new Error("表达式不能为空");
  const meaninglessStructureRegex = /^(&&|\|\||\(\))+$/;
  if (meaninglessStructureRegex.test(exprWithoutSpace))
    throw new Error(
      `表达式结构无效，不能仅包含符号或空括号："${originalExpr}"`
    );
  const replacedExpr = expression.replace(numberRegex, (e) => {
    const r = parseInt(e, 10) - 1;
    return conditions[r].toString();
  });
  try {
    const result = eval(replacedExpr);
    if (typeof result != "boolean")
      throw new Error("表达式计算结果不是布尔值");
    return result;
  } catch (e) {
    throw new Error(
      `表达式计算失败：${e.message}，原始表达式："${originalExpr}"`
    );
  }
}
function GenerateUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
    const r = Math.random() * 16 | 0;
    return (e === "x" ? r : r & 3 | 8).toString(16);
  });
}
const _export_sfc = (e, r) => {
  const s = e.__vccOpts || e;
  for (const [t, n] of r)
    s[t] = n;
  return s;
}, _sfc_main$t = /* @__PURE__ */ Object.assign({
  name: "DictDynamicComponents",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    modelValue: {
      type: Object,
      default: () => {
      }
    },
    rules: {
      type: Object,
      default: () => {
      }
    },
    idField: {
      type: String,
      default: "id"
    },
    componentList: {
      type: Array,
      default: () => []
    }
  },
  emits: ["pass", "fail", "update:modelValue", "action"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = toRaw(store.state.dictConfig), a = ref(null), l = e, { modelValue: c, rules: i, idField: u, componentList: f } = toRefs(l), y = s, O = computed(() => {
      var I;
      if (typeof t.colon == "boolean")
        return t.colon;
      const Q = (I = n == null ? void 0 : n.dynamicComponentsConfig) == null ? void 0 : I.isShowLabelColon;
      return typeof Q == "boolean" ? Q : !1;
    }), _ = ref([]), p = ref({});
    let N = JSON.parse(JSON.stringify(p));
    const k = (Q) => {
      var w, M, K, E, ae;
      if ((w = n.dynamicComponentsConfig) != null && w.disabledNoPlaceholder && (Q != null && Q.disabled) || (M = n.dynamicComponentsConfig) != null && M.readonlyNoPlaceholder && (Q != null && Q.readonly))
        return "";
      let I = "请选择";
      return Q != null && Q.compName && ToKebabCase(Q == null ? void 0 : Q.compName).includes("field") && (I = "请输入"), (K = n.dynamicComponentsConfig) != null && K.isShowLabelPlaceholder && (I = I + ((E = Q.props) == null ? void 0 : E.label)), ((ae = Q.props) == null ? void 0 : ae.placeholder) || I || "";
    }, L = ref(!1), x = ref(""), U = () => {
      var w, M, K, E, ae, Z, R, C, V, $, A, q, ne;
      x.value = "id" + GenerateUUID();
      let Q = [];
      for (let de = 0; de < f.value.length; de++) {
        const ee = f.value[de];
        ee != null && ee.compName && ToKebabCase(ee == null ? void 0 : ee.compName).endsWith("datetime-range") && typeof ((w = ee == null ? void 0 : ee.props) == null ? void 0 : w.isShowLabelPlaceholder) != "boolean" && (ee.props = {
          isShowLabelPlaceholder: ((M = n.dynamicComponentsConfig) == null ? void 0 : M.isShowLabelPlaceholder) || !1,
          ...ee.props
        });
        let De = null;
        if (ee != null && ee.isFormData && (ee != null && ee.fieldName) ? De = {
          ...ee,
          id: ee != null && ee[u.value] ? ee[u.value] : GenerateUUID(),
          showRuleType: (ee == null ? void 0 : ee.showRuleType) || ((K = n == null ? void 0 : n.dynamicComponentsConfig) == null ? void 0 : K.showRuleType) || "compare",
          validatorRuleType: (ee == null ? void 0 : ee.validatorRuleType) || ((E = n == null ? void 0 : n.dynamicComponentsConfig) == null ? void 0 : E.validatorRuleType) || "compare",
          // 解决重置无法正常显示或隐藏的问题 有显示规则的先给他设置为 false
          visible: ee.showRules && ee.showRules.length > 0 || ee.hidden ? !1 : (ee == null ? void 0 : ee.visible) ?? !0,
          //
          // 重点：拷贝props为新对象（若存在），断开与原item.props的引用
          props: ee.props ? {
            ...(ae = n.dynamicComponentsConfig) == null ? void 0 : ae.props,
            ...ee.props,
            id: ee != null && ee[u.value] ? ee[u.value] : GenerateUUID(),
            class: (Z = ee.props) != null && Z.class ? ee.props.class + " " + ((ee == null ? void 0 : ee.fieldName) || "") : (ee == null ? void 0 : ee.fieldName) || "",
            placeholder: k(ee)
          } : {
            ...(R = n.dynamicComponentsConfig) == null ? void 0 : R.props,
            id: ee != null && ee[u.value] ? ee[u.value] : GenerateUUID(),
            class: (ee == null ? void 0 : ee.fieldName) || "",
            placeholder: k(ee)
          }
        } : De = {
          ...ee,
          id: ee != null && ee[u.value] ? ee[u.value] : GenerateUUID(),
          showRuleType: (ee == null ? void 0 : ee.showRuleType) || ((C = n == null ? void 0 : n.dynamicComponentsConfig) == null ? void 0 : C.showRuleType) || "compare",
          validatorRuleType: (ee == null ? void 0 : ee.validatorRuleType) || ((V = n == null ? void 0 : n.dynamicComponentsConfig) == null ? void 0 : V.validatorRuleType) || "compare",
          // 解决重置无法正常显示或隐藏的问题 有显示规则的先给他设置为 false
          visible: ee.showRules && ee.showRules.length > 0 || ee.hidden ? !1 : (ee == null ? void 0 : ee.visible) ?? !0,
          // 默认为true（显示）
          // 重点：拷贝props为新对象（若存在），断开与原item.props的引用
          props: ee.props ? {
            ...ee.props
          } : {}
        }, ($ = ee.props) != null && $.rules || (A = i.value) != null && A[ee.fieldName]) {
          const _e = ((q = ee.props) == null ? void 0 : q.rules) || ((ne = i.value) == null ? void 0 : ne[ee.fieldName]) || [];
          ee.fieldName && (De.props.name = De.props.name || ee.fieldName), De.props.required = _e.some((Fe) => Fe.required) || De.props.required || !1;
          const Ve = [..._e];
          De.props.rules = Ve.map((Fe) => {
            var $e;
            const Ce = { ...Fe };
            if (Ce.required && !Ce.message && (Ce.message = De.props.placeholder || `${De.props.label}不能为空`), Ce.pattern && typeof Ce.pattern == "string" && (Ce.pattern = new RegExp(Ce.pattern)), Ce.validator) {
              if (typeof Ce.validator == "string") {
                const Oe = ($e = n.validator) == null ? void 0 : $e[Ce.validator];
                Ce.validator = Oe;
              } else if (Array.isArray(Ce.validator)) {
                const Oe = [...Ce.validator];
                De.validatorRuleType === "calculate" ? Ce.validator = () => Oe.some((ue) => CheckConditionsByOperation(ue, p.value)) : De.validatorRuleType === "compare" ? Ce.validator = () => Oe.some((ue) => CheckConditions(ue, p.value)) : De.validatorRuleType && (Ce.validator = () => {
                  let ue = [];
                  for (let ve = 0; ve < Oe.length; ve++) {
                    const ye = Oe[ve];
                    ye.type === "calculate" ? ue.push(ye.rules.some((ge) => CheckConditionsByOperation(ge, p.value))) : ye.type === "compare" && ue.push(ye.rules.some((ge) => CheckConditions(ge, p.value)));
                  }
                  return CalculateLogicalResult(ue, De.validatorRuleType);
                });
              }
            }
            return Ce;
          });
        }
        Q.push(De);
      }
      _.value = Q;
      const I = {};
      _.value.forEach((de) => {
        var ee, De;
        if (de.isFormData && de.fieldName) {
          const _e = (ee = c.value) == null ? void 0 : ee[de.fieldName];
          I[de.fieldName] = _e !== void 0 ? _e : ((De = de == null ? void 0 : de.props) == null ? void 0 : De.modelValue) !== void 0 ? de.props.modelValue : "";
        }
      }), p.value = JSON.parse(JSON.stringify(I));
    }, le = computed(() => typeof t.isScrollToFormError == "boolean" ? t.isScrollToFormError : n.dynamicComponentsConfig.isScrollToFormError), J = async (Q) => {
      var V;
      const I = JSON.parse(JSON.stringify(p.value)), w = sortComponentsByIdDependencies(_.value), M = [], K = ($) => typeof $ == "string" ? $.split(",").filter(Boolean) : Array.isArray($) ? $ : [], E = async () => {
        if (a.value)
          return;
        const $ = 1e3, A = 50;
        let q = 0;
        return new Promise((ne) => {
          const de = () => {
            a.value || q >= $ ? ne() : (q += A, setTimeout(de, A));
          };
          de();
        });
      }, ae = async ($) => {
        if (await E(), !a.value)
          return !1;
        try {
          return await a.value.validate($), !0;
        } catch {
          return !1;
        }
      }, Z = async ($) => {
        var A;
        await E(), (A = a.value) == null || A.resetValidation($);
      }, R = {
        // 处理"calculate"类型
        calculate: ($) => $.showRules.some((A) => CheckConditionsByOperation(A, I)),
        // 处理"compare"类型
        compare: ($) => $.showRules.some((A) => CheckConditions(A, I)),
        // 处理"validate"类型
        validate: async ($) => {
          const A = K($.showRules);
          if (await ae(A))
            return !0;
          {
            const ne = A.filter((de) => de !== Q);
            return await Z(ne), !1;
          }
        },
        // 处理嵌套类型（showRuleType为逻辑运算符，如"&&"、"||"）
        default: async ($) => {
          const A = [];
          for (const q of $.showRules)
            switch (q.type) {
              case "calculate":
                A.push(q.rules.some((ne) => CheckConditionsByOperation(ne, I)));
                break;
              case "compare":
                A.push(q.rules.some((ne) => CheckConditions(ne, I)));
                break;
              case "validate": {
                const ne = K(q.rules), de = await ae(ne);
                if (!de) {
                  const ee = ne.filter((De) => De !== Q);
                  await Z(ee);
                }
                A.push(de);
                break;
              }
              default:
                A.push(!1);
            }
          return CalculateLogicalResult(A, $.showRuleType);
        }
      };
      for (const $ of w) {
        if ($.hidden)
          continue;
        const A = $.visible;
        let q = A;
        $.showRules && $.showRules.length > 0 && (q = await (R[$.showRuleType] || R.default)($)), $.visible = q, $.fieldName && !A && q && M.push($.fieldName), !q && $.fieldName && (I[$.fieldName] = Array.isArray(I[$.fieldName]) ? [] : "");
      }
      const C = M.filter(($) => {
        var ee, De;
        const A = w.find((_e) => _e.fieldName === $);
        if (!(((De = (ee = A == null ? void 0 : A.props) == null ? void 0 : ee.rules) == null ? void 0 : De.length) > 0))
          return !1;
        const ne = p.value[$];
        return typeof ne == "string" ? !!ne.trim() : typeof ne == "object" && ne !== null && Object.keys(ne).length > 0;
      });
      C.length > 0 && (await E(), (V = a.value) == null || V.validate(C));
    }, j = () => {
      const Q = JSON.parse(JSON.stringify(p.value));
      for (let I = 0; I < _.value.length; I++) {
        const w = _.value[I];
        !w.visible && !w.hidden && delete Q[w.fieldName];
      }
      return Q;
    }, te = (Q, I, w = "") => {
      const M = [];
      if (typeof Q != "object" || Q === null || I === null)
        return Q !== I && M.push({
          key: w,
          oldVal: I,
          newVal: Q
        }), M;
      const K = /* @__PURE__ */ new Set([...Object.keys(Q), ...Object.keys(I)]);
      for (const E of K) {
        const ae = w ? `${w}.${E}` : E, Z = Q[E], R = I[E];
        typeof Z == "object" && Z !== null && !Array.isArray(Z) ? M.push(...te(Z, R, ae)) : Z !== R && M.push({
          key: ae,
          oldVal: R,
          newVal: Z
        });
      }
      return M;
    };
    watch(f, () => {
      U();
    }, {
      deep: !0,
      immediate: !0
      // 首次执行
    });
    let z = !0;
    watch(p, (Q) => {
      var M;
      const I = JSON.parse(JSON.stringify(Q));
      if (z)
        J();
      else {
        const E = (M = te(I, N).find((ae) => {
          if (JSON.stringify(ae.newVal) !== JSON.stringify(ae.oldVal))
            return !0;
        })) == null ? void 0 : M.key;
        J(E);
      }
      N = I;
      const w = j();
      L.value = !0, y("update:modelValue", w), z = !1;
    }, {
      deep: !0,
      immediate: !0
    }), watch(() => l.modelValue, () => {
      if (L.value) {
        L.value = !1;
        return;
      }
      U();
    }, { deep: !0 });
    const H = async (Q) => {
      const I = j();
      await nextTick();
      let w = !0;
      try {
        a.value && await a.value.validate();
      } catch (M) {
        if (y("fail", M), w = !1, le.value && M && M.length > 0) {
          const K = M[0].name, E = document.querySelector(`.${x.value} .${K}`);
          E && E.scrollIntoView({
            behavior: "smooth",
            // 平滑滚动
            block: "center"
            // 垂直方向居中
          });
        }
      }
      w && y("pass", I, Q);
    }, S = async () => {
      U(), await nextTick(), a.value && setTimeout(() => {
        a.value.resetValidation();
      }, 30);
    }, m = (Q) => {
      const I = j();
      y("action", Q, I);
    }, v = ref({});
    return r({ getFormData: j, resetFormData: U, getComponentRef: (Q) => Q ? v.value[Q] : v.value, getDynamicComponentsRef: () => a.value }), (Q, I) => (openBlock(), createBlock(unref(Form), mergeProps({
      class: ["dict-dynamic-components container-class", x.value],
      ref_key: "DynamicComponentsRef",
      ref: a
    }, Q.$attrs, { colon: O.value }), {
      default: withCtx(() => [
        (openBlock(!0), createElementBlock(Fragment, null, renderList(_.value, (w, M) => {
          var K, E, ae, Z;
          return openBlock(), createElementBlock(Fragment, null, [
            w.visible ? (openBlock(), createBlock(resolveDynamicComponent(w.compName), mergeProps({
              ref_for: !0,
              ref: (R) => {
                R && w.fieldName && (v.value[w.fieldName] = R);
              },
              key: M
            }, w.props, {
              onSubmit: (R) => H(w),
              onReset: S,
              onAction: (R) => m(w),
              modelValue: w.isFormData ? p.value[w.fieldName] : (K = w == null ? void 0 : w.props) != null && K.modelValue || ((E = w == null ? void 0 : w.props) == null ? void 0 : E.modelValue) === 0 ? (ae = w == null ? void 0 : w.props) == null ? void 0 : ae.modelValue : void 0,
              "onUpdate:modelValue": (R) => {
                w.isFormData && w.visible && (p.value[w.fieldName] = R);
              }
            }), createSlots({ _: 2 }, [
              renderList((Z = w == null ? void 0 : w.props) == null ? void 0 : Z.slotList, (R, C) => ({
                name: R.slotName,
                fn: withCtx((V) => [
                  (openBlock(), createBlock(_sfc_main$u, {
                    key: C,
                    render: R.render,
                    scope: V,
                    formData: p.value
                  }, null, 8, ["render", "scope", "formData"]))
                ])
              }))
            ]), 1040, ["onSubmit", "onAction", "modelValue", "onUpdate:modelValue"])) : createCommentVNode("", !0)
          ], 64);
        }), 256))
      ]),
      _: 1
    }, 16, ["class", "colon"]));
  }
}), dictComponent$b = /* @__PURE__ */ _export_sfc(_sfc_main$t, [["__scopeId", "data-v-f47821f3"]]), dictUseVanObj = {
  DynamicComponents: ["form"],
  List: ["list", "pull-refresh", "empty"],
  Popover: ["popover"],
  ActionSheet: ["cell", "action-sheet"],
  Cell: ["cell"],
  Cells: ["cell"],
  // 按钮组件（仅依赖基础button）
  Buttons: ["button"],
  // 按钮组件（仅依赖基础button）
  Button: ["button"],
  // 日历组件（依赖基础图标、表单字段，最后是日历本身）
  Calendar: ["icon", "field", "calendar"],
  // 级联选择器（基础组件→容器→选择器→级联组件）
  Cascader: ["toast", "icon", "field", "popup", "picker", "cascader"],
  TreeSelect: ["icon", "field", "popup", "picker"],
  // 复选框（基础字段→复选框组→复选框）
  Checkbox: ["field", "checkbox-group", "checkbox"],
  // 日期选择（基础组件→弹出层→日期选择器）
  Date: ["icon", "field", "popup", "date-picker"],
  // 日期时间选择器（基础组件→选择器组→时间/日期选择器）
  DatePicker: ["icon", "field", "popup", "picker-group", "time-picker", "date-picker"],
  // 日期范围选择（基础组件→选择器组→日期选择器）
  DateRange: ["icon", "field", "popup", "picker-group", "date-picker"],
  // 日期时间选择（基础组件→选择器组→时间/日期选择器）
  Datetime: ["icon", "field", "popup", "picker-group", "date-picker", "time-picker"],
  // 日期时间范围选择（基础组件→选择器组→时间/日期选择器）
  DatetimeRange: ["icon", "field", "popup", "picker-group", "date-picker", "time-picker"],
  // 下拉组件（依赖popup，但在映射中未显式声明，保持原结构）
  DropdownItem: ["dropdown-item"],
  // 下拉组件（依赖popup，但在映射中未显式声明，保持原结构）
  DropdownMenu: ["dropdown-menu", "dropdown-item"],
  // 表单字段（基础组件）
  Field: ["field"],
  // 多选组件（基础组件→单元格→复选框→选择器→弹出层）
  MultipleSelect: [
    "icon",
    "field",
    "cell",
    "cell-group",
    "checkbox-group",
    "checkbox",
    "picker",
    "popup",
    "search",
    "empty"
  ],
  // 单选框（基础字段→单选框组→单选框）
  Radio: ["field", "radio-group", "radio"],
  // 选择器（基础组件→弹出层→选择器）
  Select: ["icon", "field", "popup", "picker", "search", "empty"],
  // 标签页（标签组→标签项）
  Tabs: ["tabs", "tab"],
  // 标签组件（基础组件）
  Tag: ["tag"],
  // 标签组件（基础组件）
  Text: ["tag"],
  // 时间选择（基础组件→弹出层→时间选择器）
  Time: ["icon", "field", "popup", "time-picker"],
  // 时间范围选择（基础组件→选择器组→时间选择器）
  TimeRange: ["icon", "field", "popup", "picker-group", "time-picker"]
};
function getVantStyles(e, r = dictUseVanObj) {
  return r[e] ? r[e].map((s) => `vant/es/${s}/style`) : [];
}
function DictResolver(e = {}) {
  const {
    componentsPreFix: r = "Dict",
    from: s = "vue3-vant4-dict"
  } = e;
  return (t) => {
    if (t.startsWith(r)) {
      const n = t.slice(r.length), a = getVantStyles(n);
      return {
        from: s,
        // 组件导入路径
        name: n,
        // 导入的组件名（与导出的命名一致）
        sideEffects: a,
        // 样式路径
        as: `${r}${n}`
      };
    }
  };
}
const vantComponentPriority = [
  "icon",
  // 最基础的图标组件
  "field",
  // 表单基础组件
  "button",
  // 按钮组件
  "cell",
  // 单元格组件
  "cell-group",
  // 单元格组组件
  "popup",
  // 弹窗基础组件
  "popover",
  // 弹窗基础组件
  "overlay",
  // 遮罩层组件
  "checkbox",
  // 复选框组件
  "checkbox-group",
  // 复选框组组件
  "radio",
  // 单选框组件
  "radio-group",
  // 单选框组组件
  "tag",
  // 标签组件
  "picker",
  // 选择器基础组件
  "picker-group",
  // 选择器组组件
  "action-sheet",
  // 底部操作菜单
  "time-picker",
  // 时间选择器（依赖picker）
  "date-picker",
  // 日期选择器（依赖picker）
  "tabs",
  // 标签页组件
  "tab",
  // 标签页项组件
  "calendar",
  // 日历组件（较复杂）
  "cascader",
  // 级联选择器（依赖多个基础组件）
  "dropdown-menu",
  // 下拉组件（依赖popup等）
  "dropdown-item"
  // 下拉组件（依赖popup等）
];
function getComponentNameFromPath(e) {
  const r = e.match(/vant\/es\/([^\/]+)\/style/);
  return r ? r[1] : "";
}
function sortVantStylesByPriority(e) {
  return [...e].sort((r, s) => {
    const t = getComponentNameFromPath(r), n = getComponentNameFromPath(s), a = vantComponentPriority.indexOf(t), l = vantComponentPriority.indexOf(n);
    return a !== -1 && l !== -1 ? a - l : a !== -1 ? -1 : l !== -1 ? 1 : t.localeCompare(n);
  });
}
dictComponent$b.install = function(e, r = "Dict") {
  const s = dictComponent$b.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent$b);
};
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent$b
}, Symbol.toStringTag, { value: "Module" }));
_sfc_main$u.install = function(e, r = "Dict") {
  const s = _sfc_main$u.name.slice(4), t = r + s;
  e.component(t, _sfc_main$u);
};
const __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$u
}, Symbol.toStringTag, { value: "Module" })), _hoisted_1$f = ["id"], _sfc_main$s = /* @__PURE__ */ Object.assign({
  name: "DictActionSheet",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    // cell是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // cell是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    isLink: {
      type: Boolean,
      default: !0
    },
    data: {
      type: Array
    },
    //是否返回键值
    keyValue: {
      type: Boolean,
      default: !1
    },
    dictType: {
      type: [String, Object]
    },
    //请求的码表值
    disabledObj: {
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
  },
  emits: ["dictChange", "action-sheet-select"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = s, l = e, { inheritStyle: c, inheritClass: i, isLink: u, data: f, dictType: y, disabledObj: O, filterDataFun: _, disabledDataFun: p, keyValue: N } = toRefs(l), k = toRaw(store.state.dictConfig);
    let L = ref("");
    const x = reactive({ list: [] }), U = ref(!1), le = (I) => {
      var w;
      x.list = JSON.parse(JSON.stringify(I)), x.list.length > 0 && ((w = x.list[0]) != null && w.name) || (x.list = x.list.map((M) => ({
        name: M,
        [k.format.value]: M
      })));
    }, J = computed(() => store.state.isGettingAllDictTypes), j = computed(() => store.state.isGettingDictTypes);
    watch(f, (I) => {
      I && le(I);
    }, {
      immediate: !0
      // 首次执行
    }), watch(j, (I) => {
      !I.includes(y.value) && !(f != null && f.value) && te();
    }), watch(J, (I) => {
      !I && !(f != null && f.value) && te();
    });
    const te = async () => {
      if (!y.value || f.value && f.value.length >= 0)
        return;
      let I = [];
      if (typeof y.value == "object") {
        L.value = y.value.type;
        const w = await store.actions.getDictDataObj(L.value);
        I = [].concat(w[L.value]);
        const {
          filters: M,
          filterType: K = k.format.value,
          reverse: E = !1
        } = y.value, ae = typeof M == "string" ? M.split(",") : M;
        E ? I = I.filter((Z) => !ae.includes(Z[K])) : I = I.filter((Z) => ae.includes(Z[K]));
      } else {
        L.value = y.value;
        const w = await store.actions.getDictDataObj(L.value);
        I = [].concat(w[L.value]);
      }
      if (_.value && (I = _.value(I)), p.value)
        I = I.map((w) => ({
          ...w,
          [k.format.disabled]: p.value(w)
        }));
      else if (O.value) {
        const {
          disabledValues: w,
          disabledType: M = k.format.value,
          reverse: K = !1
        } = O.value, E = typeof w == "string" ? w.split(",") : w;
        K ? I = I.map((ae) => {
          const Z = JSON.parse(JSON.stringify(ae));
          return Z[k.format.disabled] = !E.includes(Z[M]) || Z[k.format.disabled], Z;
        }) : I = I.map((ae) => {
          const Z = JSON.parse(JSON.stringify(ae));
          return Z[k.format.disabled] = E.includes(Z[M]) || Z[k.format.disabled], Z;
        });
      }
      x.list = I.map((w) => ({
        name: w[k.format.label],
        color: w[k.format.color],
        icon: w[k.format.icon],
        disabled: w[k.format.disabled],
        ...w
      }));
    }, z = (I, w) => {
      N.value ? a("dictChange", I) : a("dictChange", I[k.format.value]), a("action-sheet-select", I, w), U.value = !1;
    };
    onMounted(() => {
      f != null && f.value || te();
    });
    const H = computed(() => {
      const I = {};
      return Object.entries(t).forEach(([w, M]) => {
        const K = ToKebabCase(w);
        if (!K.startsWith("action-sheet-") && !K.startsWith("on-action-sheet-")) {
          const E = ToCamelCase(K);
          let ae = !1;
          i.value || (K === "class" ? ae = !0 : K === "cell-class" && (I.class = M, ae = !0)), !ae && !c.value && (K === "style" ? ae = !0 : K === "cell-style" && (I.style = M, ae = !0)), ae || (I[E] = M);
        }
      }), I;
    }), S = computed(() => {
      const I = {};
      return Object.entries(t).forEach(([w, M]) => {
        const K = ToKebabCase(w);
        if (K.startsWith("action-sheet-") || K.startsWith("on-action-sheet-")) {
          const E = ToCamelCase(K.replace("action-sheet-", ""));
          I[E] = M;
        }
      }), I;
    }), m = computed(() => {
      const I = {};
      return Object.entries(n).forEach(([w, M]) => {
        if (w.startsWith("action-sheet-")) {
          const K = w.replace("action-sheet-", "");
          I[K] = {
            originalName: w,
            slotContent: M
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), I;
    }), v = ref(null), P = () => v.value, G = ref(null);
    return r({ getVanCellRef: P, getVanActionSheetRef: () => G.value }), (I, w) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-action-sheet-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", I.$attrs.class]),
      style: normalizeStyle(I.$attrs.style),
      id: I.$attrs.id
    }, [
      createVNode(unref(Cell$1), mergeProps({
        ref_key: "VanCellRef",
        ref: v
      }, H.value, {
        "is-link": unref(u),
        onClick: w[0] || (w[0] = (M) => U.value = !0)
      }), createSlots({ _: 2 }, [
        renderList(I.$slots, (M, K, E) => ({
          name: K,
          fn: withCtx((ae) => [
            K.startsWith("action-sheet-") ? createCommentVNode("", !0) : renderSlot(I.$slots, K, mergeProps({ key: E }, ae))
          ])
        }))
      ]), 1040, ["is-link"]),
      createVNode(unref(ActionSheet$1), mergeProps({
        ref_key: "VanActionSheetRef",
        ref: G,
        show: U.value,
        "onUpdate:show": w[1] || (w[1] = (M) => U.value = M),
        actions: x.list
      }, S.value, { onSelect: z }), createSlots({ _: 2 }, [
        renderList(m.value, (M, K, E) => ({
          name: K,
          fn: withCtx((ae) => [
            renderSlot(I.$slots, M.originalName, mergeProps({ key: E }, ae))
          ])
        }))
      ]), 1040, ["show", "actions"])
    ], 14, _hoisted_1$f));
  }
});
_sfc_main$s.install = function(e, r = "Dict") {
  const s = _sfc_main$s.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$s);
};
const __vite_glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$s
}, Symbol.toStringTag, { value: "Module" })), GetLabelByCode = (e, r, s) => new Promise((t, n) => {
  const { format: a } = store.state.dictConfig, l = store.state.dictCodes;
  let c = [];
  if (!l || !l[r])
    if (store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes) {
      const i = setInterval(() => {
        if (!(store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes)) {
          if (clearInterval(i), c = store.state.dictCodes[r], !c) {
            n(`不存在类型为：${r} 的字典字段，请确认后再填写`);
            return;
          }
          const u = c.find((f) => f[a.value] === e);
          t(u ? u[a.label] : s ?? "");
        }
      }, 1e3);
    } else
      store.actions.getDictDataObj(r).then((i) => {
        if (c = i[r], !c) {
          n(`不存在类型为：${r} 的字典字段，请确认后再填写`);
          return;
        }
        const u = c.find((f) => f[a.value] === e);
        t(u ? u[a.label] : s ?? "");
      });
  else {
    c = l[r];
    const i = c.find((u) => u[a.value] === e);
    t(i ? i[a.label] : s ?? "");
  }
});
function GetLabelByCodesDothings(e, r, s, t, n = "--") {
  const a = [];
  for (let l = 0; l < e.length; l++) {
    const c = r.find((i) => i[s.value] === e[l]);
    c ? a.push(c) : a.push({
      [s.label]: t ?? (e[l] === 0 ? 0 : e[l] || n),
      [s.value]: e[l]
    });
  }
  return a;
}
const GetLabelByCodes = (e, r, s) => {
  const t = {
    defaultVal: null,
    emptyText: "--",
    formatFun: (n, a) => n.map((l) => l[a.label]).join(","),
    spacer: ","
  };
  return Object.assign(t, s), new Promise((n, a) => {
    let l = [];
    Array.isArray(e) ? l = e : typeof e == "string" && (l = e.split(t.spacer));
    const { format: c } = store.state.dictConfig, i = store.state.dictCodes;
    let u = [];
    if (!i || !i[r])
      if (store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes) {
        const f = setInterval(() => {
          if (!(store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes)) {
            if (clearInterval(f), u = store.state.dictCodes[r], !u) {
              a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
              return;
            }
            const y = GetLabelByCodesDothings(
              l,
              u,
              c,
              t.defaultVal,
              t.emptyText
            );
            n(
              y && y.length > 0 ? t.formatFun(y, c) : t.defaultVal
            );
          }
        }, 1e3);
      } else
        store.actions.getDictDataObj(r).then((f) => {
          if (u = f[r], !u) {
            a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
            return;
          }
          const y = GetLabelByCodesDothings(
            l,
            u,
            c,
            t.defaultVal,
            t.emptyText
          );
          n(
            y && y.length > 0 ? t.formatFun(y, c) : t.defaultVal
          );
        });
    else {
      u = i[r];
      const f = GetLabelByCodesDothings(
        l,
        u,
        c,
        t.defaultVal,
        t.emptyText
      );
      n(
        f && f.length > 0 ? t.formatFun(f, c) : t.defaultVal
      );
    }
  });
}, GetCodeByLabel = (e, r, s) => new Promise((t, n) => {
  const { format: a } = store.state.dictConfig, l = store.state.dictCodes;
  let c = [];
  if (!l || !l[r])
    if (store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes) {
      const i = setInterval(() => {
        if (!(store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes)) {
          if (clearInterval(i), c = store.state.dictCodes[r], !c) {
            n(`不存在类型为：${r} 的字典字段，请确认后再填写`);
            return;
          }
          const u = c.find((f) => f[a.label] === e);
          t(u ? u[a.value] : s ?? "");
        }
      }, 1e3);
    } else
      store.actions.getDictDataObj(r).then((i) => {
        if (c = i[r], !c) {
          n(`不存在类型为：${r} 的字典字段，请确认后再填写`);
          return;
        }
        const u = c.find((f) => f[a.label] === e);
        t(u ? u[a.value] : s ?? "");
      });
  else {
    c = l[r];
    const i = c.find((u) => u[a.label] === e);
    t(i ? i[a.value] : s ?? "");
  }
});
function GetCodeByLabelsDothings(e, r, s, t) {
  const n = [];
  for (let a = 0; a < e.length; a++) {
    const l = r.find((c) => c[s.label] === e[a]);
    l ? n.push(l) : n.push({
      [s.label]: e[a],
      [s.value]: t
    });
  }
  return n;
}
const GetCodeByLabels = (e, r, s) => {
  const t = {
    defaultVal: null,
    formatFun: (n, a) => n.map((l) => l[a.value]).join(","),
    spacer: ","
  };
  return Object.assign(t, s), new Promise((n, a) => {
    let l = [];
    Array.isArray(e) ? l = e : typeof e == "string" && (l = e.split(t.spacer));
    const { format: c } = store.state.dictConfig, i = store.state.dictCodes;
    let u = [];
    if (!i || !i[r])
      if (store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes) {
        const f = setInterval(() => {
          if (!(store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes)) {
            if (clearInterval(f), u = store.state.dictCodes[r], !u) {
              a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
              return;
            }
            const y = GetCodeByLabelsDothings(
              l,
              u,
              c,
              t.defaultVal
            );
            n(
              y && y.length > 0 ? t.formatFun(y, c) : t.defaultVal
            );
          }
        }, 1e3);
      } else
        store.actions.getDictDataObj(r).then((f) => {
          if (u = f[r], !u) {
            a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
            return;
          }
          const y = GetCodeByLabelsDothings(
            l,
            u,
            c,
            t.defaultVal
          );
          n(
            y && y.length > 0 ? t.formatFun(y, c) : t.defaultVal
          );
        });
    else {
      u = i[r];
      const f = GetCodeByLabelsDothings(
        l,
        u,
        c,
        t.defaultVal
      );
      n(
        f && f.length > 0 ? t.formatFun(f, c) : t.defaultVal
      );
    }
  });
}, GetDictObjByDictTypes = (e) => new Promise((r, s) => {
  let t = [], n = "";
  Array.isArray(e) ? (n = e.join(","), t = e) : typeof e == "string" && (n = e, t = e.split(","));
  const a = store.state.dictCodes, l = store.state.dictConfig;
  if (!a || JSON.stringify(a) === "{}")
    return store.mutations.ADD_IS_GETTING_DICT_TYPES(n), l.getDictCodeApi(l.formatterRequest(l.query, n)).then((c) => {
      var O;
      store.mutations.REMOVE_IS_GETTING_DICT_TYPES(n);
      const i = l.formatterDictList(c, e), u = formatDictData(i, l.filterDataFun, l.disabledDataFun, (O = l == null ? void 0 : l.format) == null ? void 0 : O.disabled), f = JSON.parse(JSON.stringify(u)), y = Object.assign(store.state.dictCodes, f);
      l.storage.setItem(
        l.dictDataKey,
        JSON.stringify(y)
      ), store.mutations.SET_DICT_CODES(y), r(u);
    });
  {
    const c = [], i = {};
    for (let u = 0; u < t.length; u++) {
      if (a[t[u]]) {
        i[t[u]] = a[t[u]];
        continue;
      }
      c.push(t[u]);
    }
    if (c.length > 0)
      return store.mutations.ADD_IS_GETTING_DICT_TYPES(c.join(",")), l.getDictCodeApi(
        l.formatterRequest(l.query, c.join(","))
      ).then((u) => {
        var k;
        store.mutations.REMOVE_IS_GETTING_DICT_TYPES(c.join(","));
        const f = l.formatterDictList(u, e), y = formatDictData(f, l.filterDataFun, l.disabledDataFun, (k = l == null ? void 0 : l.format) == null ? void 0 : k.disabled), O = JSON.parse(JSON.stringify(y)), _ = Object.assign(store.state.dictCodes, O);
        l.storage.setItem(
          l.dictDataKey,
          JSON.stringify(_)
        ), store.mutations.SET_DICT_CODES(_);
        const p = Object.assign(i, O), N = [];
        for (const L in p)
          (!p[L] || p[L].length === 0) && N.push(L);
        N.length > 0 && s(
          `不存在类型为：${N.join(
            "、"
          )} 的字典字段，请确认后再填写`
        ), r(p);
      });
    r(i);
  }
}), GetItemByCode = (e, r, s) => new Promise((t, n) => {
  const { format: a } = store.state.dictConfig, l = store.state.dictCodes;
  let c = [];
  if (!l || !l[r])
    if (store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes) {
      const i = setInterval(() => {
        if (!(store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes)) {
          if (clearInterval(i), c = store.state.dictCodes[r], !c) {
            n(`不存在类型为：${r} 的字典字段，请确认后再填写`);
            return;
          }
          const u = c.find((f) => f[a.value] === e);
          t(u || (s ?? ""));
        }
      }, 1e3);
    } else
      store.actions.getDictDataObj(r).then((i) => {
        if (c = i[r], !c) {
          n(`不存在类型为：${r} 的字典字段，请确认后再填写`);
          return;
        }
        const u = c.find((f) => f[a.value] === e);
        t(u || (s ?? ""));
      });
  else {
    c = l[r];
    const i = c.find((u) => u[a.value] === e);
    t(i || (s ?? ""));
  }
}), _sfc_main$r = /* @__PURE__ */ Object.assign({
  name: "DictButton",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    actionType: {
      type: String,
      default: "submit"
    },
    modelValue: {},
    dictType: {
      type: [String]
    },
    //请求的码表值
    judgeTypeFun: {
      type: Function
    },
    type: {
      type: String,
      default: ""
    },
    judgeColorFun: {
      type: Function
    },
    color: {
      type: String,
      default: ""
    },
    judgeDisabledFun: {
      type: Function
    },
    disabled: {
      type: Boolean
    },
    defaultVal: {
      type: [String],
      default: null
    },
    emptyText: {
      type: [String],
      default: "--"
    }
  },
  emits: ["submit", "reset", "action"],
  setup(e, { expose: r, emit: s }) {
    const t = e, { defaultVal: n, emptyText: a, modelValue: l, dictType: c, judgeTypeFun: i, type: u, judgeColorFun: f, color: y, judgeDisabledFun: O, disabled: _, actionType: p } = toRefs(t), N = toRaw(store.state.dictConfig), k = s, L = useAttrs(), x = computed(() => i.value ? i.value(l.value) : u.value ? u.value : J.value && J.value[N.format.type] ? J.value[N.format.type] : "primary"), U = computed(() => f.value ? f.value(l.value) : y.value ? y.value : J.value && J.value[N.format.color] ? J.value[N.format.color] : ""), le = computed(() => O.value ? O.value(l.value) : J.value && J.value[N.format.disabled] ? J.value[N.format.disabled] : !!_.value);
    let J = ref(null), j = ref(null);
    watchEffect(() => {
      if (!c.value) {
        j.value = l.value;
        return;
      }
      GetItemByCode(l.value, c.value).then((S) => {
        S ? (J.value = S, j.value = S[N.format.label]) : (J.value = null, j.value = String(n.value ?? (l.value === 0 ? 0 : l.value || a.value)));
      });
    });
    const te = () => {
      le.value || k(p.value, L);
    }, z = ref(null);
    return r({ getVanButtonRef: () => z.value }), (S, m) => (openBlock(), createBlock(unref(Button$1), mergeProps({
      class: "van-button-dict",
      ref_key: "VanButtonRef",
      ref: z,
      text: unref(j),
      type: x.value,
      color: U.value,
      disabled: le.value
    }, S.$attrs, { onClick: te }), createSlots({ _: 2 }, [
      renderList(S.$slots, (v, P, G) => ({
        name: P,
        fn: withCtx((Q) => [
          renderSlot(S.$slots, P, mergeProps({ key: G }, Q))
        ])
      }))
    ]), 1040, ["text", "type", "color", "disabled"]));
  }
});
_sfc_main$r.install = function(e, r = "Dict") {
  const s = _sfc_main$r.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$r);
};
const __vite_glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$r
}, Symbol.toStringTag, { value: "Module" })), _hoisted_1$e = ["id"], _sfc_main$q = /* @__PURE__ */ Object.assign({
  name: "DictButtons",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    dictType: {
      type: [String, Object]
    },
    //请求的码表值
    disabledObj: {
      type: Object
    },
    //过滤函数
    filterDataFun: {
      type: Function
    },
    //禁用函数
    disabledDataFun: {
      type: Function
    },
    buttonList: {
      type: Array,
      default: () => []
    },
    col: {
      type: [String, Number],
      default: 1
    },
    gap: {
      type: [Number, String, Array],
      default: "12"
    },
    defaultVal: {
      type: [String],
      default: null
    },
    emptyText: {
      type: [String],
      default: "--"
    }
  },
  emits: ["submit", "reset", "action"],
  setup(e, { expose: r, emit: s }) {
    const t = s, n = e, { defaultVal: a, emptyText: l, dictType: c, disabledObj: i, filterDataFun: u, disabledDataFun: f, buttonList: y, col: O, gap: _ } = toRefs(n), p = toRaw(store.state.dictConfig), N = useAttrs();
    let k = ref("");
    const L = computed(() => {
      const m = {};
      return Object.entries(N).forEach(([v, P]) => {
        const G = ToKebabCase(v);
        if (G.startsWith("button-") || G.startsWith("on-button")) {
          const Q = ToCamelCase(G.replace("button-", ""));
          m[Q] = P;
        }
      }), m;
    }), x = computed(() => {
      const m = Number(O.value), v = 100 / m, P = Array.isArray(_.value) ? _.value : String(_.value).split(" "), G = P[0], I = (P[1] || G) * (m - 1) / m;
      return `calc(${v}% - ${I}px)`;
    }), U = computed(() => {
      const m = Array.isArray(_.value) ? _.value : String(_.value).split(" "), v = m[0], P = m[1] || v;
      return `${v}px ${P}px`;
    });
    function le(m) {
      return {
        ...L.value,
        ...m
      };
    }
    const J = ref([]), j = async () => {
      if (!c.value)
        return;
      let m = [];
      if (typeof c.value == "object") {
        k.value = c.value.type;
        const v = await store.actions.getDictDataObj(k.value);
        m = [].concat(v[k.value]);
        const {
          filters: P,
          filterType: G = p.format.value,
          reverse: Q = !1
        } = c.value, I = typeof P == "string" ? P.split(",") : P;
        Q ? m = m.filter((w) => !I.includes(w[G])) : m = m.filter((w) => I.includes(w[G]));
      } else {
        k.value = c.value;
        const v = await store.actions.getDictDataObj(k.value);
        m = [].concat(v[k.value]);
      }
      if (u.value && (m = u.value(m)), f.value)
        m = m.map((v) => ({
          ...v,
          [p.format.disabled]: f.value(v)
        }));
      else if (i.value) {
        const {
          disabledValues: v,
          disabledType: P = p.format.value,
          reverse: G = !1
        } = i.value, Q = typeof v == "string" ? v.split(",") : v;
        G ? m = m.map((I) => {
          const w = JSON.parse(JSON.stringify(I));
          return w[p.format.disabled] = !Q.includes(w[P]) || w[p.format.disabled], w;
        }) : m = m.map((I) => {
          const w = JSON.parse(JSON.stringify(I));
          return w[p.format.disabled] = Q.includes(w[P]) || w[p.format.disabled], w;
        });
      }
      J.value = m.map((v) => ({
        type: v[p.format.type],
        text: v[p.format.label],
        color: v[p.format.color],
        icon: v[p.format.icon],
        disabled: v[p.format.disabled],
        actionType: "submit",
        ...v
      }));
    };
    async function te() {
      if (c.value) {
        j();
        return;
      }
      let m = [];
      for (let v = 0; v < y.value.length; v++) {
        const P = y.value[v];
        if (P.dictType) {
          const G = await GetItemByCode(P.modelValue, P.dictType);
          P.type = P.type || G[p.format.type] || "", P.text = String(P.text || (G ? G[p.format.label] : (P.defaultVal || a.value) ?? (P.modelValue === 0 ? 0 : P.modelValue || P.emptyText || l.value))), P.color = P.color || G[p.format.color] || "", P.icon = P.icon || G[p.format.icon] || "", P.disabled = P.disabled ?? (G[p.format.disabled] || !1);
        }
        m.push(P);
      }
      J.value = m;
    }
    onMounted(() => {
      te();
    }), watch(
      () => n.buttonList,
      () => {
        te();
      },
      { deep: !0 }
      // 深层监听数组/对象变化
    );
    const z = (m) => {
      m.disabled || (m.actionType === "submit" ? t("submit", m) : m.actionType === "reset" ? t("reset", m) : m.actionType === "action" && t("action", m));
    }, H = ref([]);
    return r({ getVanButtonRefs: () => H.value }), (m, v) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-buttons-dict", m.$attrs.class]),
      id: m.$attrs.id,
      style: normalizeStyle({ ...m.$attrs.style, gap: U.value })
    }, [
      (openBlock(!0), createElementBlock(Fragment, null, renderList(J.value, (P, G) => (openBlock(), createBlock(unref(Button$1), mergeProps({
        ref_for: !0,
        ref: (Q) => {
          Q && (H.value[G] = Q);
        },
        key: G,
        style: { width: x.value },
        onClick: (Q) => z(P)
      }, le(P)), createSlots({ _: 2 }, [
        renderList(P.slotList, (Q, I) => ({
          name: Q.slotName,
          fn: withCtx((w) => [
            (openBlock(), createBlock(_sfc_main$u, {
              key: I,
              render: Q.render,
              scope: w
            }, null, 8, ["render", "scope"]))
          ])
        }))
      ]), 1040, ["style", "onClick"]))), 128))
    ], 14, _hoisted_1$e));
  }
}), dictComponent$a = /* @__PURE__ */ _export_sfc(_sfc_main$q, [["__scopeId", "data-v-c4ac1b08"]]);
dictComponent$a.install = function(e, r = "Dict") {
  const s = dictComponent$a.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent$a);
};
const __vite_glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent$a
}, Symbol.toStringTag, { value: "Module" })), DEFAULT_FORMATS = {
  date: "yyyy-MM-dd",
  month: "yyyy-MM",
  datetime: "yyyy-MM-dd hh:mm:ss",
  time: "hh:mm:ss",
  year: "yyyy"
}, IsDate = (e) => {
  const r = e.replace(/-|\./g, "/");
  var s = new Date(e), t = new Date(r);
  return !isNaN(s.getTime()) || !isNaN(t.getTime());
}, FormatDate = (e, r = "datetime", s) => {
  const t = store.state.dictConfig.formatDate;
  if (t)
    return t(e, r = "datetime", s);
  if (!e || !r)
    return s ?? "";
  if (Object.keys(DEFAULT_FORMATS).includes(r) && (r = DEFAULT_FORMATS[r]), e = formatDateString(e), e instanceof Date || (typeof e == "number" || IsDate(e) ? e = new Date(e) : e = new Date(Number(e))), r === "timestamp")
    return e.getTime();
  const n = {
    "M+": e.getMonth() + 1,
    "d+": e.getDate(),
    "h+": e.getHours(),
    "m+": e.getMinutes(),
    "s+": e.getSeconds(),
    "q+": Math.floor((e.getMonth() + 3) / 3),
    S: e.getMilliseconds()
  };
  /(y+)/.test(r) && (r = r.replace(RegExp.$1, String(e.getFullYear()).substr(4 - RegExp.$1.length)));
  for (const a in n) {
    const l = new RegExp(`(${a})`);
    l.test(r) && (r = r.replace(l, RegExp.$1.length === 1 ? n[a] : ("00" + n[a]).substr(String(n[a]).length)));
  }
  return r;
};
function formatDateString(e) {
  if (typeof e != "string" && typeof e != "number")
    return e;
  typeof e == "string" && (e = e.replace(/-/g, "/"));
  const r = String(e);
  if (!/^\d+$/.test(r))
    return r;
  const s = r.length;
  if (s === 4) {
    const t = `${r}/01/01`;
    return IsDate(t) ? t : e;
  } else if (s === 6) {
    const t = r.substring(0, 4), n = r.substring(4, 6), a = `${t}/${n}/01`;
    return IsDate(a) ? a : e;
  } else if (s === 8) {
    const t = r.substring(0, 4), n = r.substring(4, 6), a = r.substring(6, 8), l = `${t}/${n}/${a}`;
    return IsDate(l) ? l : e;
  } else if (s === 10) {
    const t = r.substring(0, 4), n = r.substring(4, 6), a = r.substring(6, 8), l = r.substring(8, 10), c = `${t}/${n}/${a} ${l}:00:00`;
    return IsDate(c) ? c : e;
  } else if (s === 12) {
    const t = r.substring(0, 4), n = r.substring(4, 6), a = r.substring(6, 8), l = r.substring(8, 10), c = r.substring(10, 12), i = `${t}/${n}/${a} ${l}:${c}:00`;
    return IsDate(i) ? i : e;
  } else if (s === 14) {
    const t = r.substring(0, 4), n = r.substring(4, 6), a = r.substring(6, 8), l = r.substring(8, 10), c = r.substring(10, 12), i = r.substring(12, 14), u = `${t}/${n}/${a} ${l}:${c}:${i}`;
    return IsDate(u) ? u : e;
  } else
    return e;
}
const _hoisted_1$d = ["id"], _sfc_main$p = /* @__PURE__ */ Object.assign({
  name: "DictCalendar",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    minDate: {
      type: [Date, Number, String],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = (/* @__PURE__ */ new Date()).getDate();
        return new Date(e, r, s);
      }
    },
    maxDate: {
      type: [Date, Number, String],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = r + 6 > 11 ? (r + 6) % 12 : r + 6, t = r + 6 > 11 ? e + 1 : yaer, n = (/* @__PURE__ */ new Date()).getDate();
        return new Date(t, s, n);
      }
    },
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    // field是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // field是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    calendarTitle: {
      type: String,
      default: ""
    },
    // 展示右边箭头
    showArrow: {
      type: Boolean,
      default: !0
    },
    // 是否展示清理
    clearable: {
      type: Boolean,
      default: !1
    },
    calendarType: {
      type: String,
      default: "single",
      validate(e) {
        return ["single", "multiple", "range"].includes(e);
      }
    },
    formateShowValue: {
      type: Function,
      default: (e, r = "") => e && e.length > 0 ? `选择了 ${e.length} 个日期` : r || ""
    },
    //多个日期之间的间隔符 选择范围时的分隔符
    spacer: {
      type: String,
      default: " 至 "
    },
    // 显示在输入框中的格式
    format: {
      type: String,
      default: "yyyy-MM-dd"
    },
    // 可选，绑定值的格式。不指定则绑定值为 Date 对象
    valueFormat: {
      type: String,
      default: ""
    },
    //默认值
    defaultVal: {
      type: [String, Number],
      default: null
    },
    // 默认值是否开启 校验 不可编辑时才显示
    openDefaultValJudge: {
      type: Boolean,
      default: !0
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "calendar-confirm"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = s, l = e, { openDefaultValJudge: c, inheritStyle: i, inheritClass: u, calendarTitle: f, showArrow: y, clearable: O, calendarType: _, formateShowValue: p, spacer: N, format: k, valueFormat: L, defaultVal: x, modelValue: U } = toRefs(l), le = computed(() => new Date(l.minDate)), J = computed(() => new Date(l.maxDate));
    let j = ref(""), te = ref(!1), z = ref("");
    const H = computed(() => {
      const C = !!v("disabled"), V = !!v("readonly");
      return !(C || V);
    }), S = async (C) => {
      await nextTick();
      const V = H.value && c.value ? "" : x.value;
      if (!C || C.length === 0 || C === V) {
        j.value = V, E.value.reset();
        return;
      }
      if (_.value === "multiple")
        if (L.value) {
          const $ = [];
          for (let q = 0; q < C.length; q++)
            $.push(new Date(C[q]));
          E.value.reset($);
          const A = $.map((q) => FormatDate(q, k.value, V));
          j.value = p.value(A, V);
        } else {
          E.value.reset(C);
          const $ = C.map((A) => FormatDate(A, k.value, V));
          j.value = p.value($, V);
        }
      else if (_.value === "range") {
        if (L.value) {
          const A = [];
          for (let ne = 0; ne < C.length; ne++)
            A.push(new Date(C[ne]));
          E.value.reset(A);
          const q = A.map((ne) => FormatDate(ne, k.value, V));
          j.value = q.join(N.value);
        } else {
          E.value.reset(C);
          const A = C.map((q) => FormatDate(q, k.value, V));
          j.value = p.value(A, V);
        }
        const $ = C.map((A) => FormatDate(A, k.value, V));
        j.value = $.join(N.value);
      } else if (L.value) {
        const $ = FormatDate(C, "yyyy-MM-dd");
        E.value.reset(new Date($)), j.value = FormatDate(C, k.value, V);
      } else
        j.value = FormatDate(C, k.value, V), E.value.reset(C);
    };
    watch(() => U, (C) => {
      z.value = C.value;
    }, {
      deep: !0,
      immediate: !0
    }), watch(z, (C, V) => {
      C !== V && (S(C), a("update:modelValue", C));
    }, {
      immediate: !0
    }), watch(te, async (C) => {
      C && (await nextTick(), S(z.value));
    });
    const m = inject(FORM_KEY, null), v = (C) => {
      if (isDef(l[C]))
        return l[C];
      if (m && isDef(m.props[C]))
        return m.props[C];
    }, P = (C) => {
      const V = H.value && c.value ? "" : x.value;
      if (L.value ? _.value === "multiple" || _.value === "range" ? z.value = C.map(($) => FormatDate($, L.value, V)) : z.value = FormatDate(C, L.value, V) : z.value = C, _.value === "multiple") {
        const $ = C.map((A) => FormatDate(A, k.value, V));
        j.value = p.value($, V);
      } else if (_.value === "range")
        if (C.length === 0)
          j.value = V;
        else {
          const $ = [
            FormatDate(C[0], k.value, V),
            FormatDate(C[1], k.value, V)
          ];
          j.value = $.join(N.value);
        }
      else
        j.value = FormatDate(C, k.value, V);
      te.value = !1, setTimeout(() => {
        a("dictChange", z.value), a("calendar-confirm", C);
      }, 0);
    }, G = () => {
      H.value && (te.value = !0);
    }, Q = computed(() => {
      const C = {};
      return Object.entries(n).forEach(([V, $]) => {
        if (V.startsWith("calendar-")) {
          const A = V.replace("calendar-", "");
          C[A] = {
            originalName: V,
            slotContent: $
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), C;
    }), I = computed(() => {
      const C = {};
      return Object.entries(t).forEach(([V, $]) => {
        const A = ToKebabCase(V);
        if (!A.startsWith("calendar-") && !A.startsWith("on-calendar-")) {
          const q = ToCamelCase(A);
          let ne = !1;
          u.value || (A === "class" ? ne = !0 : A === "field-class" && (C.class = $, ne = !0)), !ne && !i.value && (A === "style" ? ne = !0 : A === "field-style" && (C.style = $, ne = !0)), ne || (C[q] = $);
        }
      }), C;
    }), w = computed(() => {
      const C = {};
      return Object.entries(t).forEach(([V, $]) => {
        const A = ToKebabCase(V);
        if (A.startsWith("calendar-") || A.startsWith("on-calendar-")) {
          const q = ToCamelCase(A.replace("calendar-", ""));
          C[q] = $;
        }
      }), C;
    }), M = async () => {
      z.value = _ === "single" ? "" : [], S(z.value), await nextTick(), setTimeout(() => {
        a("dictChange", z.value);
      }, 0);
    }, K = computed(() => {
      const C = t.arrowDirection || t["arrow-direction"];
      return C ? `arrow-${C}` : "arrow";
    }), E = ref(null), ae = () => E.value, Z = ref(null);
    return r({ getVanCalendarRef: ae, getVanFieldRef: () => Z.value }), (C, V) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-calendar-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", C.$attrs.class]),
      style: normalizeStyle(C.$attrs.style),
      id: C.$attrs.id
    }, [
      createVNode(unref(Field$1), mergeProps({
        ref_key: "VanFieldRef",
        ref: Z,
        type: "text"
      }, I.value, {
        readonly: "",
        disabled: e.disabled,
        required: e.required,
        modelValue: unref(j),
        "onUpdate:modelValue": V[0] || (V[0] = ($) => isRef(j) ? j.value = $ : j = $),
        "is-link": H.value && unref(y),
        onClick: G
      }), createSlots({ _: 2 }, [
        renderList(C.$slots, ($, A, q) => ({
          name: A,
          fn: withCtx((ne) => [
            A.startsWith("calendar-") ? createCommentVNode("", !0) : renderSlot(C.$slots, A, mergeProps({ key: q }, ne))
          ])
        })),
        H.value ? {
          name: "right-icon",
          fn: withCtx(() => [
            unref(z) && unref(z).length !== 0 && unref(O) ? (openBlock(), createBlock(unref(Icon), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: withModifiers(M, ["stop"])
            })) : withDirectives((openBlock(), createBlock(unref(Icon), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: K.value,
              name: K.value
            }, null, 8, ["name"])), [
              [vShow, !unref(y)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["disabled", "required", "modelValue", "is-link"]),
      createVNode(unref(Calendar$1), mergeProps({
        ref_key: "VanCalendarRef",
        ref: E,
        show: unref(te),
        "onUpdate:show": V[1] || (V[1] = ($) => isRef(te) ? te.value = $ : te = $),
        title: unref(f) || C.$attrs.title,
        minDate: le.value,
        maxDate: J.value
      }, w.value, {
        type: unref(_),
        onConfirm: P
      }), createSlots({ _: 2 }, [
        renderList(Q.value, ($, A, q) => ({
          name: A,
          fn: withCtx((ne) => [
            renderSlot(C.$slots, $.originalName, mergeProps({ key: q }, ne))
          ])
        }))
      ]), 1040, ["show", "title", "minDate", "maxDate", "type"])
    ], 14, _hoisted_1$d));
  }
});
_sfc_main$p.install = function(e, r = "Dict") {
  const s = _sfc_main$p.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$p);
};
const __vite_glob_0_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$p
}, Symbol.toStringTag, { value: "Module" })), ListToTree = (e, r, s) => {
  const t = {
    idField: "id",
    //唯一标识字段名
    parentIdField: "parentId",
    //父节点唯一标识字段名
    childrenField: "children",
    //子节点标识字段名
    firstId: "0",
    // 根节点值
    valueField: "id",
    // 树形值对应的字段名
    valueArrField: "valueArr",
    //给对象新增的value数组字段名
    labelField: "label",
    //label字段名
    labelArrField: "labelArr",
    //给对象新增的中文数组字段名
    idArrField: "idArr",
    //给对象新增的id数组字段名
    levelField: "level",
    //给对象新增的层级字段名
    level: 0,
    // 给根目录配置的层级
    leafField: "leaf"
    //叶子节点标识字段名
  };
  Object.assign(t, r), s || (s = {
    [t.idField]: t.firstId,
    [t.levelField]: t.level,
    [t.labelArrField]: [],
    [t.valueArrField]: [],
    [t.idArrField]: []
  });
  for (var n = [], a, l = 0; l < e.length; l++)
    if (e[l][t.parentIdField] === s[t.idField]) {
      var c = e[l];
      c[t.levelField] = s[t.levelField] + 1, c[t.labelArrField] = s[t.labelArrField].concat(c[t.labelField]), c[t.idArrField] = s[t.idArrField].concat(c[t.idField]), c[t.valueArrField] = s[t.valueArrField].concat(c[t.valueField]), a = ListToTree(e, r, c), a.length > 0 ? (c[t.childrenField] = a, c[t.leafField] = !1) : c[t.leafField] = !0, n.push(c);
    }
  return n;
};
function GetTreeItemByCode(e, r, s) {
  const t = {
    idField: "id",
    //唯一标识字段名
    parentIdField: "parentId"
    //父节点唯一标识字段名
  };
  Object.assign(t, s);
  const n = r.find((a) => a[t.idField] === e);
  return n ? GetTreeItemByCode(n[t.parentIdField], r, t).concat([n]) : [];
}
function GetTreeItemByLabel(e, r, s) {
  const t = {
    idField: "id",
    labelField: "label",
    //唯一标识字段名
    parentIdField: "parentId"
    //父节点唯一标识字段名
  };
  Object.assign(t, s);
  const n = r.find((a) => a[t.labelField] === e);
  return GetTreeItemByCode(n[t.idField], r, t);
}
const GetTreePathByValue = (e, r, s) => {
  const t = {
    valueField: "value",
    childrenField: "children"
    //子节点标识字段名
  };
  return Object.assign(t, s), r.reduce((n, a) => {
    if (a[t.valueField] === e)
      n.push(a);
    else if (a[t.childrenField] && a[t.childrenField].length) {
      const l = GetTreePathByValue(e, a[t.childrenField], s);
      l && l.length && n.unshift(a, ...l);
    }
    return n;
  }, []);
};
function TreeToList(e, r, s) {
  const t = {
    idField: "id",
    //唯一标识字段名
    parentIdField: "parentId",
    //父节点唯一标识字段名
    childrenField: "children",
    //子节点标识字段名
    firstId: "0",
    // 根节点值
    labelField: "label",
    //label字段名
    labelArrField: "labelArr",
    //给对象新增的中文数组字段名
    idArrField: "idArr",
    //给对象新增的id数组字段名
    targetArrField: "",
    //目标字段数组 多个可以用 , 分隔开
    levelField: "level",
    //给对象新增的层级字段名
    level: 0,
    // 给根目录配置的层级
    leafField: "leaf"
    //叶子节点标识字段名
  };
  Object.assign(t, r), s || (s = {
    [t.idField]: t.firstId,
    //自身id
    [t.levelField]: t.level,
    // 自身层级
    [t.labelArrField]: [],
    // 自身labelArr
    [t.idArrField]: []
    // 自身labelArr
  });
  var n = [];
  if (Array.isArray(e))
    for (var a = 0, l = e.length; a < l; a++) {
      const c = e[a], i = {
        ...c
      };
      i[t.levelField] = s[t.levelField] + 1, i[t.parentIdField] = s[t.idField], i[t.labelArrField] = s[t.labelArrField].concat([c[t.labelField]]), i[t.idArrField] = s[t.idArrField].concat([c[t.targetArrField || t.idField]]), Array.isArray(c[t.childrenField]) && c[t.childrenField].length > 0 ? (i[t.leafField] = !1, n.push(i), n = n.concat(
        TreeToList(
          c[t.childrenField],
          r,
          i
        )
      )) : (i[t.leafField] = !0, n.push(i)), delete i[t.childrenField];
    }
  return n;
}
const _hoisted_1$c = ["id"], _hoisted_2$8 = { class: "vant_cascader_title" }, _sfc_main$o = /* @__PURE__ */ Object.assign({
  name: "DictCascader",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    cascaderTitle: {
      type: String,
      default: ""
    },
    showTipsFun: {
      type: Function,
      default: (e) => {
        showToast(e);
      }
    },
    // field是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // field是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    cascaderFieldNames: {
      type: Object,
      default: () => ({})
    },
    popupRound: {
      type: Boolean,
      default: !0
    },
    popupPosition: {
      type: String,
      default: "bottom",
      validator(e) {
        return ["top", "bottom", "left", "right", "center"].includes(e);
      }
    },
    // 展示右边箭头
    showArrow: {
      type: Boolean,
      default: !0
    },
    // 是否展示清理
    clearable: {
      type: Boolean,
      default: !1
    },
    // 删除treeData的叶子节点的children字段
    delChildren: {
      type: Boolean,
      default: !1
    },
    modelValue: {},
    tips: {
      type: String
    },
    // 选择最后一级
    lastLevel: {
      type: Boolean,
      default: !1
    },
    //可以选中的最小层级
    minLevel: {
      type: [Number, String]
    },
    //最大层级
    maxLevel: {
      type: [Number, String]
    },
    cascaderPlaceholder: {
      type: String,
      default: "请选择"
    },
    // 树形数据
    treeData: {
      type: Array
    },
    spacer: {
      type: String,
      default: "/"
    },
    //选到最后一级时触发确认
    finish: {
      type: Boolean,
      default: !1
    },
    cascaderCancelButtonText: {
      type: String,
      default: ""
    },
    cascaderConfirmButtonText: {
      type: String,
      default: ""
    },
    keyValue: {
      type: Boolean,
      default: !1
    },
    dictType: {
      type: [String, Object]
    },
    //请求的码表值
    disabledObj: {
      type: Object
    },
    //过滤函数
    filterDataFun: {
      type: Function
    },
    //禁用函数
    disabledDataFun: {
      type: Function
    },
    // 配置展示值
    showValueFun: {
      type: Function
    },
    defaultVal: {
      type: [String, Number],
      default: null
    },
    // 默认值是否开启 校验 不可编辑时才显示
    openDefaultValJudge: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["dictChange", "update:modelValue", "cascader-confirm", "cascader-cancel", "cascader-finish", "cascader-close", "cascader-change"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = toRaw(store.state.dictConfig), l = inject(FORM_KEY, null), c = s, i = e, { openDefaultValJudge: u, defaultVal: f, cascaderTitle: y, showTipsFun: O, inheritStyle: _, inheritClass: p, cascaderFieldNames: N, popupRound: k, popupPosition: L, showArrow: x, clearable: U, showValueFun: le, lastLevel: J, delChildren: j, tips: te, minLevel: z, maxLevel: H, cascaderPlaceholder: S, cascaderCancelButtonText: m, cascaderConfirmButtonText: v, treeData: P, spacer: G, finish: Q, keyValue: I, dictType: w, modelValue: M, disabledObj: K, filterDataFun: E, disabledDataFun: ae } = toRefs(i);
    let Z = ref(null), R = ref([]), C = ref(null);
    const V = ref("");
    let $ = ref(!1), A = ref(""), q = ref("");
    const ne = reactive({ list: [] }), de = (o, d) => le.value ? le.value(o, d) : o.map((b) => b[ce.value.labelField]).join(d), ee = (o) => {
      if (isDef(i[o]))
        return i[o];
      if (l && isDef(l.props[o]))
        return l.props[o];
    }, De = (o) => {
      Q.value && ue(o.value), setTimeout(() => {
        c("cascader-finish", o);
      }, 0);
    }, _e = () => {
      setTimeout(() => {
        c("cascader-close");
      }, 0);
    }, Ve = (o) => {
      C.value = o.tabIndex, R.value = o.selectedOptions, setTimeout(() => {
        c("cascader-change", o);
      }, 0);
    }, Fe = (o) => {
      const d = pe.value;
      if (o)
        for (let b = 0; b < o.length; b++)
          if (o[b][d.children])
            o[b][d.children].length > 0 ? Fe(o[b][d.children]) : delete o[b][d.children];
          else
            continue;
    }, Ce = async () => {
      if (!w.value || P.value && P.value.length >= 0)
        return;
      let o = [];
      if (typeof w.value == "object") {
        q.value = w.value.type;
        const d = await store.actions.getDictDataObj(q.value);
        o = [].concat(d[q.value]);
        const {
          filters: b,
          filterType: T = pe.value.value,
          reverse: X = !1
        } = w.value, se = typeof b == "string" ? b.split(",") : b;
        X ? o = o.filter((be) => !se.includes(be[T])) : o = o.filter((be) => se.includes(be[T]));
      } else {
        q.value = w.value;
        const d = await store.actions.getDictDataObj(q.value);
        o = [].concat(d[q.value]);
      }
      if (E.value && (o = E.value(o)), ae.value)
        o = o.map((d) => ({
          ...d,
          [a.format.disabled]: ae.value(d)
        }));
      else if (K.value) {
        const {
          disabledValues: d,
          disabledType: b = pe.value.value,
          reverse: T = !1
        } = K.value, X = typeof d == "string" ? d.split(",") : d;
        T ? o = o.map((se) => {
          const be = JSON.parse(JSON.stringify(se));
          return be[a.format.disabled] = !X.includes(be[b]) || be[a.format.disabled], be;
        }) : o = o.map((se) => {
          const be = JSON.parse(JSON.stringify(se));
          return be[a.format.disabled] = X.includes(be[b]) || be[a.format.disabled], be;
        });
      }
      ne.list = o, ee("required") || ne.list.unshift({
        [a.treeSetting.valueField]: "null",
        [a.treeSetting.labelField]: "请选择"
      });
    };
    function $e(o, d) {
      if (d === 0)
        return [];
      function b(T, X) {
        const { [pe.value.children]: se, ...be } = T;
        return X > 1 && Array.isArray(se) && se.length > 0 && (be[pe.value.children] = se.map((Te) => b(Te, X - 1))), be;
      }
      return o.map((T) => b(T, d));
    }
    const Oe = (o, d) => {
      for (let b = 0; b < o.length; b++) {
        const T = o[b];
        if (T[ce.value.levelField] === d) {
          delete T[ce.value.childrenField];
          continue;
        } else {
          if (!T[ce.value.childrenField])
            continue;
          Oe(T[ce.value.childrenField], d);
        }
      }
    }, ue = (o) => {
      var d;
      if (!C.value && C.value !== 0) {
        $.value = !1;
        return;
      }
      if (!((d = R.value[C.value]) != null && d.disabled)) {
        if (o !== A.value) {
          const b = R.value[C.value][ce.value.childrenField];
          if (J.value && (b == null ? void 0 : b.length) > 0) {
            const T = te.value || "请选择最后一级选项";
            O.value(T);
            return;
          } else if (z.value && +z.value > C.value + 1) {
            const T = te.value || `请选择至少第${z.value}级`;
            O.value(T);
            return;
          }
        }
        A.value = o, $.value = !1, setTimeout(() => {
          I.value ? (c("dictChange", R.value), c("cascader-confirm", o)) : (c("dictChange", A.value), c("cascader-confirm", o));
        }, 0), V.value = de(R.value, G.value);
      }
    }, ve = () => {
      $.value = !1, c("cascader-cancel");
    }, ye = computed(() => store.state.isGettingAllDictTypes), ge = computed(() => store.state.isGettingDictTypes), ie = computed(() => {
      const o = !!ee("disabled"), d = !!ee("readonly");
      return !(o || d);
    }), ce = computed(() => {
      const o = JSON.parse(JSON.stringify(a.treeSetting)), d = t.fieldNames || t["field-names"] || {}, b = Object.assign(N.value, d), T = {
        valueField: b != null && b.value ? b.value : o.valueField,
        labelField: b != null && b.text ? b.text : o.labelField,
        childrenField: b != null && b.children ? b.children : o.childrenField
      };
      return Object.assign(o, T);
    }), he = computed(() => {
      if (P.value && P.value.length >= 0)
        return H.value || H.value === 0 ? $e(P.value, +H.value) : (j.value && Fe(P.value), P.value);
      const o = ne.list.map((T) => ({
        ...T,
        disabled: T[a.format.disabled]
      })), d = ListToTree(o, ce.value), b = JSON.parse(JSON.stringify(d));
      return H.value && b.length > 0 && Oe(b, +H.value), b || [];
    }), pe = computed(() => {
      const o = t.fieldNames || t["field-names"] || {}, d = Object.assign(N.value, o);
      return d.value = d != null && d.value ? d.value : a.treeSetting.valueField, d.text = d != null && d.text ? d.text : a.treeSetting.labelField, d.children = d != null && d.children ? d.children : a.treeSetting.childrenField, d;
    });
    watch(ge, (o) => {
      !o.includes(w.value) && !(P != null && P.value) && Ce();
    }), watch(ye, (o) => {
      !o && !(P != null && P.value) && Ce();
    }), watch(() => M, (o) => {
      if (A.value = o.value, he.value.length > 0 && (o.value || o.value === 0)) {
        const d = GetTreePathByValue(
          o.value,
          he.value,
          ce.value
        );
        d.length > 0 ? V.value = de(d, G.value) : V.value = M.value;
      } else
        o.value || o.value === 0 ? V.value = o.value : ie.value && u.value ? V.value = "" : V.value = f.value;
    }, {
      immediate: !0,
      deep: !0
    }), watch(A, (o, d) => {
      o !== d && c("update:modelValue", o);
    }), watch($, async (o) => {
      o ? Z.value = A.value : (Z.value = null, _e());
    }), watch(he, async (o) => {
      if (!(M.value || M.value === 0) || o.length === 0) {
        M.value || M.value === 0 ? V.value = M.value : ie.value && u.value ? V.value = "" : V.value = f.value;
        return;
      }
      const d = GetTreePathByValue(M.value, o, ce.value);
      d.length > 0 ? V.value = de(d, G.value) : V.value = M.value;
    }, {
      immediate: !0,
      deep: !0
    });
    const Se = () => {
      ie.value && ($.value = !0);
    }, ke = async () => {
      A.value = "", await nextTick(), c("dictChange", "");
    }, Ae = computed(() => {
      const o = t.arrowDirection || t["arrow-direction"];
      return o ? `arrow-${o}` : "arrow";
    });
    onMounted(() => {
      P != null && P.value || Ce();
    });
    const Pe = computed(() => {
      const o = {};
      return Object.entries(t).forEach(([d, b]) => {
        const T = ToKebabCase(d);
        if (!T.startsWith("cascader-") && !T.startsWith("on-cascader-") && !T.startsWith("popup-") && !T.startsWith("on-popup-")) {
          const X = ToCamelCase(T);
          let se = !1;
          p.value || (T === "class" ? se = !0 : T === "field-class" && (o.class = b, se = !0)), !se && !_.value && (T === "style" ? se = !0 : T === "field-style" && (o.style = b, se = !0)), se || (o[X] = b);
        }
      }), o;
    }), xe = computed(() => {
      const o = {};
      return Object.entries(t).forEach(([d, b]) => {
        const T = ToKebabCase(d);
        if (T.startsWith("popup-") || T.startsWith("on-popup-")) {
          const X = ToCamelCase(T.replace("popup-", ""));
          o[X] = b;
        }
      }), o;
    }), Ee = computed(() => {
      const o = {};
      return Object.entries(n).forEach(([d, b]) => {
        if (d.startsWith("popup-")) {
          const T = d.replace("popup-", "");
          o[T] = {
            originalName: d,
            slotContent: b
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), o;
    }), Ne = computed(() => {
      const o = {};
      return Object.entries(t).forEach(([d, b]) => {
        const T = ToKebabCase(d);
        if (T.startsWith("cascader-") || T.startsWith("on-cascader-")) {
          const X = ToCamelCase(T.replace("cascader-", ""));
          o[X] = b;
        }
      }), o;
    }), Re = computed(() => {
      const o = {};
      return Object.entries(n).forEach(([d, b]) => {
        if (d.startsWith("cascader-")) {
          const T = d.replace("cascader-", "");
          o[T] = {
            originalName: d,
            slotContent: b
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), o;
    }), oe = ref(null), F = () => oe.value, g = ref(null), B = () => g.value, W = ref(null);
    return r({ getVanFieldRef: F, getVanCascaderRef: B, getVanPopupRef: () => W.value }), (o, d) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-cascader-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", o.$attrs.class]),
      style: normalizeStyle(o.$attrs.style),
      id: o.$attrs.id
    }, [
      createVNode(unref(Field$1), mergeProps({
        ref_key: "VanFieldRef",
        ref: oe
      }, Pe.value, {
        readonly: "",
        disabled: e.disabled,
        required: e.required,
        modelValue: V.value,
        "onUpdate:modelValue": d[0] || (d[0] = (b) => V.value = b),
        "is-link": ie.value && unref(x),
        onClick: Se
      }), createSlots({ _: 2 }, [
        renderList(o.$slots, (b, T, X) => ({
          name: T,
          fn: withCtx((se) => [
            !T.startsWith("cascader-") && !T.startsWith("popup-") ? renderSlot(o.$slots, T, normalizeProps(mergeProps({ key: 0 }, se)), void 0, !0) : createCommentVNode("", !0)
          ])
        })),
        ie.value ? {
          name: "right-icon",
          fn: withCtx(() => [
            unref(A) && unref(U) ? (openBlock(), createBlock(unref(Icon), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: withModifiers(ke, ["stop"])
            })) : withDirectives((openBlock(), createBlock(unref(Icon), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: Ae.value,
              name: Ae.value
            }, null, 8, ["name"])), [
              [vShow, !unref(x)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["disabled", "required", "modelValue", "is-link"]),
      createVNode(unref(Popup), mergeProps({
        ref_key: "VanPopupRef",
        ref: W,
        show: unref($),
        "onUpdate:show": d[3] || (d[3] = (b) => isRef($) ? $.value = b : $ = b)
      }, xe.value, {
        round: unref(k),
        position: unref(L)
      }), createSlots({
        default: withCtx(() => [
          createVNode(unref(Cascader$1), mergeProps({
            ref_key: "VanCascaderRef",
            ref: g,
            class: "cascader",
            placeholder: unref(S),
            onClose: _e,
            onChange: Ve,
            onFinish: De,
            closeable: !1,
            modelValue: unref(Z),
            "onUpdate:modelValue": d[2] || (d[2] = (b) => isRef(Z) ? Z.value = b : Z = b),
            "field-names": pe.value,
            options: he.value
          }, Ne.value), createSlots({
            title: withCtx(() => [
              createElementVNode("div", {
                class: "van-picker__cancel",
                onClick: ve
              }, toDisplayString(unref(m) || o.$attrs.cancelButtonText || o.$attrs["cancel-button-text"] || "取消"), 1),
              createElementVNode("div", _hoisted_2$8, toDisplayString(unref(y) || o.$attrs.title), 1),
              createElementVNode("div", {
                class: "van-picker__confirm",
                onClick: d[1] || (d[1] = (b) => ue(unref(Z)))
              }, toDisplayString(unref(v) || o.$attrs.confirmButtonText || o.$attrs["confirm-button-text"] || "确定"), 1)
            ]),
            _: 2
          }, [
            renderList(Re.value, (b, T, X) => ({
              name: T,
              fn: withCtx((se) => [
                renderSlot(o.$slots, b.originalName, mergeProps({ key: X }, se), void 0, !0)
              ])
            }))
          ]), 1040, ["placeholder", "modelValue", "field-names", "options"])
        ]),
        _: 2
      }, [
        renderList(Ee.value, (b, T, X) => ({
          name: T,
          fn: withCtx((se) => [
            renderSlot(o.$slots, b.originalName, mergeProps({ key: X }, se), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ], 14, _hoisted_1$c));
  }
}), dictComponent$9 = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["__scopeId", "data-v-7876532a"]]);
dictComponent$9.install = function(e, r = "Dict") {
  const s = dictComponent$9.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent$9);
};
const __vite_glob_0_6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent$9
}, Symbol.toStringTag, { value: "Module" })), GetTreeLabelByCode = (e, r, s) => {
  const t = {
    defaultVal: null,
    formatFun: (n, a) => n.map((l) => l[a.labelField]).join("/"),
    treeSetting: {}
  };
  return Object.assign(t, s), new Promise((n, a) => {
    const { treeSetting: l } = store.state.dictConfig, c = Object.assign(l, t.treeSetting), i = store.state.dictCodes;
    let u = [];
    if (!i || !i[r])
      if (store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes) {
        const f = setInterval(() => {
          if (!(store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes)) {
            if (clearInterval(f), u = store.state.dictCodes[r], !u) {
              a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
              return;
            }
            const y = u.find((O) => O[c.valueField] === e);
            n(y ? t.formatFun(GetTreeItemByCode(y[c.idField], u, c), c) : t.defaultVal);
          }
        }, 1e3);
      } else
        store.actions.getDictDataObj(r).then((f) => {
          if (u = f[r], !u) {
            a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
            return;
          }
          const y = u.find((O) => O[c.valueField] === e);
          n(y ? t.formatFun(GetTreeItemByCode(y[c.idField], u, c), c) : t.defaultVal);
        });
    else {
      u = i[r];
      const f = u.find((y) => y[c.valueField] === e);
      n(f ? t.formatFun(GetTreeItemByCode(f[c.idField], u, c), c) : t.defaultVal);
    }
  });
};
function GetTreeLabelByCodesDothings(e, r, s, t, n, a = "--") {
  const l = [];
  for (let c = 0; c < e.length; c++) {
    const i = r.find((u) => u[n.valueField] === e[c]);
    i ? l.push(t(GetTreeItemByCode(i[n.idField], r, n), n)) : l.push(s ?? (e[c] === 0 ? 0 : e[c] || a));
  }
  return l;
}
const GetTreeLabelByCodes = (e, r, s) => {
  const t = {
    defaultVal: null,
    emptyText: "--",
    formatFunIn: (n, a) => n.map((l) => l[a.labelField]).join("/"),
    treeSetting: {},
    formatFunOut: (n) => n.join(","),
    spacer: ","
  };
  return Object.assign(t, s), new Promise((n, a) => {
    let l = [];
    Array.isArray(e) ? l = e : typeof e == "string" && (l = e.split(t.spacer));
    const { treeSetting: c } = store.state.dictConfig, i = Object.assign(c, t.treeSetting), u = store.state.dictCodes;
    let f = [];
    if (!u || !u[r])
      if (store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes) {
        const y = setInterval(() => {
          if (!(store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes)) {
            if (clearInterval(y), f = store.state.dictCodes[r], !f) {
              a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
              return;
            }
            const O = GetTreeLabelByCodesDothings(l, f, t.defaultVal, t.formatFunIn, i, t.emptyText);
            n(O && O.length > 0 ? t.formatFunOut(O) : t.defaultVal);
          }
        }, 1e3);
      } else
        store.actions.getDictDataObj(r).then((y) => {
          if (f = y[r], !f) {
            a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
            return;
          }
          const O = GetTreeLabelByCodesDothings(l, f, t.defaultVal, t.formatFunIn, i, t.emptyText);
          n(O && O.length > 0 ? t.formatFunOut(O) : t.defaultVal);
        });
    else {
      f = u[r];
      const y = GetTreeLabelByCodesDothings(l, f, t.defaultVal, t.formatFunIn, i, t.emptyText);
      n(y && y.length > 0 ? t.formatFunOut(y) : t.defaultVal);
    }
  });
}, GetTreeCodeByLabel = (e, r, s) => {
  const t = {
    defaultVal: null,
    formatFun: (n, a) => n.map((l) => l[a.valueField]).join("/"),
    treeSetting: {}
  };
  return Object.assign(t, s), new Promise((n, a) => {
    const { treeSetting: l } = store.state.dictConfig, c = Object.assign(l, t.treeSetting), i = store.state.dictCodes;
    let u = [];
    if (!i || !i[r])
      if (store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes) {
        const f = setInterval(() => {
          if (!(store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes)) {
            if (clearInterval(f), u = store.state.dictCodes[r], !u) {
              a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
              return;
            }
            const y = u.find((O) => O[c.labelField] === e);
            n(y ? t.formatFun(GetTreeItemByLabel(y[c.labelField], u, c), c) : t.defaultVal);
          }
        }, 1e3);
      } else
        store.actions.getDictDataObj(r).then((f) => {
          if (u = f[r], !u) {
            a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
            return;
          }
          const y = u.find((O) => O[c.labelField] === e);
          n(y ? t.formatFun(GetTreeItemByLabel(y[c.labelField], u, c), c) : t.defaultVal);
        });
    else {
      u = i[r];
      const f = u.find((y) => y[c.labelField] === e);
      n(f ? t.formatFun(GetTreeItemByLabel(f[c.labelField], u, c), c) : t.defaultVal);
    }
  });
};
function GetTreeCodeByLabelsDothings(e, r, s, t, n) {
  const a = [];
  for (let l = 0; l < e.length; l++) {
    const c = r.find((i) => i[n.labelField] === e[l]);
    c ? a.push(t(GetTreeItemByLabel(c[n.labelField], r, n), n)) : a.push(s);
  }
  return a;
}
const GetTreeCodeByLabels = (e, r, s) => {
  const t = {
    defaultVal: null,
    formatFunIn: (n, a) => n.map((l) => l[a.valueField]).join("/"),
    treeSetting: {},
    formatFunOut: (n) => n.join(","),
    spacer: ","
  };
  return Object.assign(t, s), new Promise((n, a) => {
    let l = [];
    Array.isArray(e) ? l = e : typeof e == "string" && (l = e.split(t.spacer));
    const { treeSetting: c } = store.state.dictConfig, i = Object.assign(c, t.treeSetting), u = store.state.dictCodes;
    let f = [];
    if (!u || !u[r])
      if (store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes) {
        const y = setInterval(() => {
          if (!(store.state.isGettingDictTypes.includes(r) || store.state.isGettingAllDictTypes)) {
            if (clearInterval(y), f = store.state.dictCodes[r], !f) {
              a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
              return;
            }
            const O = GetTreeCodeByLabelsDothings(l, f, t.defaultVal, t.formatFunIn, i);
            n(O && O.length > 0 ? t.formatFunOut(O) : t.defaultVal);
          }
        }, 1e3);
      } else
        store.actions.getDictDataObj(r).then((y) => {
          if (f = y[r], !f) {
            a(`不存在类型为：${r} 的字典字段，请确认后再填写`);
            return;
          }
          const O = GetTreeCodeByLabelsDothings(l, f, t.defaultVal, t.formatFunIn, i);
          n(O && O.length > 0 ? t.formatFunOut(O) : t.defaultVal);
        });
    else {
      f = u[r];
      const y = GetTreeCodeByLabelsDothings(l, f, t.defaultVal, t.formatFunIn, i);
      n(y && y.length > 0 ? t.formatFunOut(y) : t.defaultVal);
    }
  });
}, Mask = (e, r) => {
  let t = Object.assign({
    start: 0,
    end: 0,
    middle: 0,
    symbol: "*"
  }, r);
  if (t ? (t.start = Number(t.start), t.end = Number(t.end), t.middle = Number(t.middle)) : t = { start: 0, end: 0, symbol: "*" }, t.start < 0 || t.end < 0)
    return "";
  const n = e.length;
  if (t.start + t.end + t.middle > n)
    return e;
  let a = "";
  for (let i = 0; i < t.start && i < n; i++)
    a += e.charAt(i);
  let l = "";
  for (let i = n - 1; i >= 0 && i >= n - t.end; i--)
    l = e.charAt(i) + l;
  const c = t.symbol.repeat(Math.max(t.middle || n - t.start - t.end, 0));
  return a + c + l;
}, MaskName = (e, r = "*") => {
  const s = store.state.dictConfig.mask;
  if (s.name)
    return s.name(e, r);
  if (!e || typeof e != "string")
    return e;
  const t = [
    "欧阳",
    "太史",
    "端木",
    "上官",
    "司马",
    "东方",
    "独孤",
    "南宫",
    "万俟",
    "闻人",
    "夏侯",
    "诸葛",
    "尉迟",
    "公羊",
    "赫连",
    "澹台",
    "皇甫",
    "宗政",
    "濮阳",
    "公冶",
    "太叔",
    "申屠",
    "公孙",
    "慕容",
    "仲孙",
    "钟离",
    "长孙",
    "宇文",
    "司徒",
    "鲜于",
    "司空",
    "闾丘",
    "子车",
    "亓官",
    "司寇",
    "巫马",
    "公西",
    "颛孙",
    "壤驷",
    "公良",
    "漆雕",
    "乐正",
    "宰父",
    "谷梁",
    "拓跋",
    "夹谷",
    "轩辕",
    "令狐",
    "段干",
    "百里",
    "呼延",
    "东郭",
    "南门",
    "羊舌",
    "微生",
    "公户",
    "公玉",
    "公仪",
    "梁丘",
    "公仲",
    "公上",
    "公门",
    "公山",
    "公坚",
    "左丘",
    "公伯",
    "西门",
    "公祖",
    "第五",
    "公乘",
    "贯丘",
    "公皙",
    "南荣",
    "东里",
    "东宫",
    "仲长",
    "子书",
    "子桑",
    "即墨",
    "达奚",
    "褚师"
  ];
  if (t.some(
    (a) => e.startsWith(a)
  ))
    return e.length <= 2 ? e : e.substring(0, 2) + (e.length > 2 ? r : "") + (e.length > 3 ? e.substring(3) : "");
  {
    if (e.length <= 1)
      return e;
    const a = e.substring(0, 2);
    return e.length >= 4 && !t.includes(a) && /^[\u4e00-\u9fa5]{2}$/.test(a) ? e.substring(0, 2) + (e.length > 2 ? r : "") + (e.length > 3 ? e.substring(3) : "") : e[0] + (e.length > 1 ? r : "") + (e.length > 2 ? e.substring(2) : "");
  }
}, MaskEmail = (e, r = "*", s = 2, t = 1) => {
  const n = store.state.dictConfig.mask;
  if (n.email)
    return n.email(e, r, s, t);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))
    return e;
  const [l, c] = e.split("@");
  return l.length <= s + t ? l[0] + r.repeat(l.length - 1) + "@" + c : l.substring(0, s) + r.repeat(l.length - s - t) + l.substring(l.length - t) + "@" + c;
}, MaskIdCard = (e, r = "*") => {
  const s = store.state.dictConfig.mask;
  return s.idCard ? s.idCard(e, r) : e ? Mask(e, { start: 4, end: 4, symbol: r }) : "";
}, MaskPhone = (e, r = "*") => {
  const s = store.state.dictConfig.mask;
  return s.mobile ? s.mobile(e, r) : e ? e.length !== 11 ? e : Mask(String(e), { start: 3, end: 4, symbol: r }) : "";
}, MaskAddress = (e, r = "*") => {
  const s = store.state.dictConfig.mask;
  if (s.address)
    return s.address(e, r);
  if (!e)
    return "";
  const t = e.trim().split(/\s+/), n = t.length;
  let a = "";
  for (let l = 0; l < n; l++)
    /^[\u4e00-\u9fa5]+$/.test(t[l]) ? a += Mask(t[l], { start: 1, symbol: r }) : a += Mask(t[l], { start: 2, symbol: r }), l < n - 1 && (a += " ");
  return a;
}, maskTypeObj = {
  mobile: MaskPhone,
  name: MaskName,
  email: MaskEmail,
  address: MaskAddress,
  idCard: MaskIdCard
}, Desensitization = (e, r) => {
  const s = Object.assign(maskTypeObj, store.state.dictConfig.mask);
  if (typeof r == "string" && (r = {
    maskType: r
  }), r.maskType === "none")
    return e;
  const t = {
    start: 0,
    // 从前往后保留的位数，默认为 0
    middle: 0,
    // 0 表示中间剩多少位就展示多少位
    end: 0,
    // 从后往前保留的位数，默认为 0
    symbol: "*",
    // 替换的字符，默认为 *
    defaultVal: "",
    maskType: ""
  };
  if (Object.assign(t, r), !e)
    return t.defaultVal;
  if (t.maskType) {
    if (!Object.keys(s).includes(t.maskType)) {
      console.error("maskType参数错误");
      return;
    }
    return s[t.maskType](e, t.symbol);
  }
  const n = {
    start: Number(t.start),
    end: Number(t.end),
    middle: Number(t.middle),
    symbol: t.symbol
  };
  return Mask(e, n);
}, _sfc_main$n = /* @__PURE__ */ Object.assign({
  name: "DictCell",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    modelValue: {
      type: [String, Number, Array],
      required: !0
    },
    dictType: {
      type: String
    },
    //请求的码表值
    // 是否展示层级路径
    showTreePath: {
      type: Boolean,
      default: !1
    },
    spacer: {
      type: String,
      default: "/"
    },
    dictOptions: {
      type: Object,
      default: () => {
      }
    },
    dictTreeOptions: {
      type: Object,
      default: () => {
      }
    },
    maskType: {
      type: [String, Array, Object],
      default: ""
    },
    maskStart: {
      type: [Number, String]
    },
    maskMiddle: {
      type: [Number, String]
    },
    maskEnd: {
      type: [Number, String]
    },
    maskSymbol: {
      type: String
    },
    dateFormat: {
      type: String
    },
    defaultVal: {
      type: [String, Number],
      default: null
    },
    emptyText: {
      type: [String, Number],
      default: "--"
    }
  },
  setup(e, { expose: r }) {
    const s = e, { modelValue: t, dictType: n, showTreePath: a, dictOptions: l, dictTreeOptions: c, maskType: i, maskStart: u, maskMiddle: f, maskEnd: y, maskSymbol: O, dateFormat: _, defaultVal: p, emptyText: N } = toRefs(s);
    let k = ref(null);
    const L = computed(() => !!i.value || !!u.value || !!f.value || !!y.value), x = async () => {
      if (!n.value)
        return;
      const S = await store.actions.getDictDataObj(n.value);
      [].concat(S[n.value]);
      const m = {
        defaultVal: p.value,
        emptyText: N.value
      };
      if (a.value) {
        const v = Object.assign(m, c.value);
        k.value = await GetTreeLabelByCodes(t.value, n.value, v);
      } else {
        const v = Object.assign(m, l.value);
        k.value = await GetLabelByCodes(t.value, n.value, v);
      }
    }, U = async () => {
      if (L.value)
        if (i.value)
          if (Array.isArray(i.value)) {
            const S = {
              start: u.value || i.value[0] || 0,
              middle: f.value || i.value[1] || 0,
              end: y.value || i.value[2] || 0,
              symbol: O.value || i.value[3] || "*",
              defaultVal: p.value
            };
            k.value = Desensitization(t.value, S);
          } else if (typeof i.value == "object") {
            const S = {
              start: u.value || 0,
              middle: f.value || 0,
              end: y.value || 0,
              symbol: O.value || "*",
              defaultVal: p.value
            }, m = Object.assign(S, i.value);
            k.value = Desensitization(t.value, m);
          } else
            k.value = Desensitization(t.value, i.value);
        else {
          const S = {
            start: u.value || 0,
            middle: f.value || 0,
            end: y.value || 0,
            symbol: O.value || "*",
            defaultVal: p.value
          };
          k.value = Desensitization(t.value, S);
        }
    }, le = async () => {
      _.value && (k.value = FormatDate(t.value, _.value, p.value));
    }, J = computed(() => store.state.isGettingAllDictTypes), j = computed(() => store.state.isGettingDictTypes);
    watch(j, (S) => {
      n.value && !S.includes(n.value) && x();
    }), watch(J, (S) => {
      n.value && !S && x();
    }), watch(() => t, () => {
      te();
    });
    const te = async () => {
      if (!(t.value || t.value === 0)) {
        k.value = p.value ?? N.value;
        return;
      }
      n.value ? x() : L.value ? U() : _.value ? le() : k.value = t.value || t.value === 0 ? t.value : p.value;
    };
    onMounted(() => {
      te();
    });
    const z = ref(null);
    return r({ getVanCellRef: () => z.value }), (S, m) => (openBlock(), createBlock(unref(Cell$1), mergeProps({
      class: "van-cell-dict",
      ref_key: "VanCellRef",
      ref: z
    }, S.$attrs, { value: unref(k) }), createSlots({ _: 2 }, [
      renderList(S.$slots, (v, P, G) => ({
        name: P,
        fn: withCtx((Q) => [
          renderSlot(S.$slots, P, mergeProps({ key: G }, Q))
        ])
      }))
    ]), 1040, ["value"]));
  }
});
_sfc_main$n.install = function(e, r = "Dict") {
  const s = _sfc_main$n.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$n);
};
const __vite_glob_0_7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$n
}, Symbol.toStringTag, { value: "Module" })), _hoisted_1$b = ["id"], _sfc_main$m = /* @__PURE__ */ Object.assign({
  name: "DictCells",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    cellList: {
      type: Array,
      default: () => []
    },
    itemGap: {
      type: [Number, String, Array],
      default: [0, 12]
    },
    col: {
      type: [String, Number],
      default: 1
    },
    gap: {
      type: [Number, String, Array],
      default: "12"
    },
    titleAlign: {
      type: String,
      validator(e) {
        return ["", "top", "left", "right", "center"].includes(e);
      },
      default: ""
    },
    valueAlign: {
      type: String,
      validator(e) {
        return ["", "left", "right", "center"].includes(e);
      },
      default: ""
    },
    cellStyle: {
      type: Object,
      default: () => {
      }
    },
    titleStyle: {
      type: Object,
      default: () => {
      }
    },
    defaultVal: {
      type: [String, Number],
      default: null
    },
    emptyText: {
      type: [String, Number],
      default: "--"
    }
  },
  setup(e, { expose: r }) {
    const s = e, { cellList: t, col: n, itemGap: a, titleAlign: l, cellStyle: c, titleStyle: i, valueAlign: u, gap: f, defaultVal: y, emptyText: O } = toRefs(s), _ = useAttrs(), p = computed(() => {
      const S = {};
      return Object.entries(_).forEach(([m, v]) => {
        const P = ToKebabCase(m);
        if (P.startsWith("cell-") || P.startsWith("on-cell-")) {
          const G = ToCamelCase(P.replace("cell-", ""));
          S[G] = v;
        }
      }), S;
    }), N = computed(() => {
      const S = Array.isArray(f.value) ? f.value : String(f.value).split(" "), m = S[0], v = S[1] || m;
      return `${m}px ${v}px`;
    }), k = computed(() => {
      const S = Number(n.value), m = 100 / S, v = Array.isArray(f.value) ? f.value : String(f.value).split(" "), P = v[0], Q = (v[1] || P) * (S - 1) / S;
      return `calc(${m}% - ${Q}px)`;
    });
    function L(S) {
      const m = {
        ...p.value,
        ...S
      };
      let v = ["van-cells-title"];
      if (p.value.titleClass)
        if (Array.isArray(p.value.titleClass))
          v = v.concat(p.value.titleClass);
        else if (typeof p.value.titleClass == "string") {
          const G = p.value.titleClass.split(" ");
          v = v.concat(G);
        } else
          typeof p.value.titleClass == "object" && Object.keys(p.value.titleClass).forEach((G) => {
            p.value.titleClass[G] && v.push(G);
          });
      if (S.titleClass)
        if (Array.isArray(S.titleClass))
          v = v.concat(S.titleClass);
        else if (typeof S.titleClass == "string") {
          const G = S.titleClass.split(" ");
          v = v.concat(G);
        } else
          typeof S.titleClass == "object" && Object.keys(S.titleClass).forEach((G) => {
            S.titleClass[G] && v.push(G);
          });
      m.titleClass = v;
      let P = j(S);
      if (p.value.valueClass)
        if (Array.isArray(p.value.valueClass))
          P = P.concat(p.value.valueClass);
        else if (typeof p.value.valueClass == "string") {
          const G = p.value.valueClass.split(" ");
          P = P.concat(G);
        } else
          typeof p.value.valueClass == "object" && Object.keys(p.value.valueClass).forEach((G) => {
            p.value.valueClass[G] && P.push(G);
          });
      if (S.valueClass)
        if (Array.isArray(S.valueClass))
          P = P.concat(S.valueClass);
        else if (typeof S.valueClass == "string") {
          const G = S.valueClass.split(" ");
          P = P.concat(G);
        } else
          typeof S.valueClass == "object" && Object.keys(S.valueClass).forEach((G) => {
            S.valueClass[G] && P.push(G);
          });
      return m.valueClass = P, m;
    }
    const x = ref([]), U = (S) => {
      if (S.maskType)
        if (Array.isArray(S.maskType)) {
          const m = {
            start: S.maskStart || S.maskType[0] || 0,
            middle: S.maskMiddle || S.maskType[1] || 0,
            end: S.maskEnd || S.maskType[2] || 0,
            symbol: S.maskSymbol || S.maskType[3] || "*",
            defaultVal: S.defaultVal || y.value
          };
          return Desensitization(S.modelValue, m);
        } else if (typeof S.maskType == "object") {
          const m = {
            start: S.maskStart || 0,
            middle: S.maskMiddle || 0,
            end: S.maskEnd || 0,
            symbol: S.maskSymbol || "*",
            defaultVal: S.defaultVal || y.value
          }, v = Object.assign(m, S.maskType);
          return Desensitization(S.modelValue, v);
        } else
          return Desensitization(S.modelValue, S.maskType);
      else {
        const m = {
          start: S.maskStart || 0,
          middle: S.maskMiddle || 0,
          end: S.maskEnd || 0,
          symbol: S.maskSymbol || "*",
          defaultVal: S.defaultVal || y.value
        };
        return Desensitization(S.modelValue, m);
      }
    };
    async function le() {
      let S = [];
      for (let m = 0; m < t.value.length; m++) {
        const v = t.value[m];
        if (v.modelValue || v.modelValue === 0)
          if (v.dictType) {
            let P = "";
            const G = {
              defaultVal: v.defaultVal ?? (v.emptyText || v.emptyText === 0) ? null : y.value,
              emptyText: v.emptyText ?? O.value
            };
            if (v.showTreePath) {
              const Q = Object.assign(G, (v == null ? void 0 : v.dictTreeOptions) || {});
              P = await GetTreeLabelByCodes(v.modelValue, v.dictType, Q);
            } else {
              const Q = Object.assign(G, (v == null ? void 0 : v.dictOptions) || {});
              P = await GetLabelByCodes(v.modelValue, v.dictType, Q);
            }
            v.value = P;
          } else
            v.maskType || v.maskStart || v.maskMiddle || v.maskEnd ? v.value = U(v) : v.dateFormat ? v.value = FormatDate(v.modelValue, v.dateFormat, v.defaultVal || y.value) : v.value = v.modelValue || v.modelValue === 0 ? v.modelValue : y.value;
        else
          v.value = v.defaultVal ?? v.emptyText ?? y.value ?? O.value;
        S.push(v);
      }
      x.value = S;
    }
    onMounted(() => {
      le();
    }), watch(
      () => s.cellList,
      () => {
        le();
      },
      { deep: !0 }
      // 深层监听数组/对象变化
    );
    const J = (S) => {
      const m = {};
      return S.titleWidth && (m.width = S.titleWidth || "fit-content"), S.titleAlign === "top" || !S.titleAlign && l.value === "top" ? (m.width = "100%", m.textAlign = "left") : m.textAlign = S.titleAlign || l.value || "left", {
        ...i.value,
        ...S.titleStyle,
        ...m
      };
    }, j = (S) => {
      const m = ["van-cells-value"];
      if (S.titleAlign === "top" || !S.titleAlign && l.value === "top")
        m.push("text-width-full"), m.push("text-align-left");
      else {
        let v = S.valueAlign || u.value || "right";
        m.push("text-align-" + v);
      }
      return m;
    }, te = (S) => {
      const m = S.titleAlign === "top" || !S.titleAlign && l.value === "top", v = Array.isArray(a.value) ? a.value : String(a.value).split(" "), P = v[0], G = v[1] || P;
      return {
        ...c.value,
        display: "flex",
        // display: flex; 避免被cellStyle 覆盖
        width: S.cellWidth || k.value,
        gap: `${P}px ${G}px`,
        "flex-direction": m ? "column" : "row"
      };
    }, z = ref([]);
    return r({ getVanCellRefs: () => z.value }), (S, m) => (openBlock(), createElementBlock("div", {
      id: S.$attrs.id,
      class: normalizeClass([S.$attrs.class, "van-cells-dict", String(unref(n)) === "1" ? "" : "has-padding"]),
      style: normalizeStyle({ ...S.$attrs.style, gap: String(unref(n)) === "1" ? 0 : N.value })
    }, [
      (openBlock(!0), createElementBlock(Fragment, null, renderList(x.value, (v, P) => (openBlock(), createBlock(unref(Cell$1), mergeProps({
        ref_for: !0,
        ref: (G) => {
          G && (z.value[P] = G);
        },
        class: ["van-cell-dict", String(unref(n)) === "1" ? "" : "no-border"],
        key: P,
        style: te(v),
        titleStyle: J(v)
      }, L(v)), createSlots({ _: 2 }, [
        renderList(v.slotList, (G, Q) => ({
          name: G.slotName,
          fn: withCtx((I) => [
            (openBlock(), createBlock(_sfc_main$u, {
              key: Q,
              render: G.render,
              scope: I
            }, null, 8, ["render", "scope"]))
          ])
        }))
      ]), 1040, ["class", "style", "titleStyle"]))), 128))
    ], 14, _hoisted_1$b));
  }
}), dictComponent$8 = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["__scopeId", "data-v-f6a5f999"]]);
dictComponent$8.install = function(e, r = "Dict") {
  const s = dictComponent$8.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent$8);
};
const __vite_glob_0_8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent$8
}, Symbol.toStringTag, { value: "Module" })), _sfc_main$l = /* @__PURE__ */ Object.assign({
  name: "DictCheckbox"
}, {
  __name: "index",
  props: {
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    checkboxGroupDirection: {
      type: String,
      validate(e) {
        return ["horizontal", "vertical"].includes(e);
      },
      default: "horizontal"
    },
    checkboxGroupShape: {
      type: String,
      validate(e) {
        return ["square", "round"].includes(e);
      },
      default: "square"
    },
    data: {
      type: Array
    },
    //格式化数据
    format: {
      type: Object,
      default: () => ({
        label: "label",
        value: "value",
        disabled: "disabled"
      })
    },
    //是否返回键值
    keyValue: {
      type: Boolean,
      default: !1
    },
    dictType: {
      type: [String, Object]
    },
    //请求的码表值
    modelValue: {},
    //接受外部v-model传入的值
    disabledObj: {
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
  },
  emits: ["dictChange", "update:modelValue"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = s, l = e, { checkboxGroupDirection: c, checkboxGroupShape: i, data: u, format: f, keyValue: y, dictType: O, modelValue: _, disabledObj: p, filterDataFun: N, disabledDataFun: k } = toRefs(l);
    let L = ref([]), x = ref("");
    const U = reactive({ list: [] }), le = toRaw(store.state.dictConfig), J = inject(FORM_KEY, null), j = (R) => {
      if (isDef(l[R]))
        return l[R];
      if (J && isDef(J.props[R]))
        return J.props[R];
    }, te = (R) => {
      U.list = JSON.parse(JSON.stringify(R)), U.list.length > 0 && U.list[0][f.value.value] ? U.list = U.list.map((C) => ({
        [le.format.value]: C[f.value.value],
        [le.format.label]: C[f.value.label],
        [le.format.disabled]: C[f.value.disabled],
        ...C
      })) : U.list = U.list.map((C) => ({
        [le.format.value]: C,
        [le.format.label]: C
      }));
    }, z = computed(() => store.state.isGettingAllDictTypes), H = computed(() => store.state.isGettingDictTypes), S = computed(() => {
      const R = !!j("disabled"), C = !!j("readonly");
      return !(R || C);
    });
    watch(H, (R) => {
      !R.includes(O.value) && !(u != null && u.value) && v();
    }), watch(z, (R) => {
      !R && !(u != null && u.value) && v();
    }), watch(() => _, (R) => {
      L.value = R.value;
    }, {
      immediate: !0,
      deep: !0
    }), watch(L, (R, C) => {
      R !== C && a("update:modelValue", R);
    }), watch(u, (R) => {
      R && te(R);
    }, {
      immediate: !0
      // 首次执行
    });
    const m = () => {
      if (!y.value) {
        a("dictChange", L.value);
        return;
      }
      a(
        "dictChange",
        U.list.filter((R) => L.value.includes(R[le.format.value]))
      );
    }, v = async () => {
      if (!O.value || u.value && u.value.length >= 0)
        return;
      let R = [];
      if (typeof O.value == "object") {
        x.value = O.value.type;
        const C = await store.actions.getDictDataObj(x.value);
        R = [].concat(C[x.value]);
        const {
          filters: V,
          filterType: $ = le.format.value,
          reverse: A = !1
        } = O.value, q = typeof V == "string" ? V.split(",") : V;
        A ? R = R.filter((ne) => !q.includes(ne[$])) : R = R.filter((ne) => q.includes(ne[$]));
      } else {
        x.value = O.value;
        const C = await store.actions.getDictDataObj(x.value);
        R = [].concat(C[x.value]);
      }
      if (N.value && (R = N.value(R)), k.value)
        R = R.map((C) => ({
          ...C,
          [le.format.disabled]: k.value(C)
        }));
      else if (p.value) {
        const {
          disabledValues: C,
          disabledType: V = le.format.value,
          reverse: $ = !1
        } = p.value, A = typeof C == "string" ? C.split(",") : C;
        $ ? R = R.map((q) => {
          const ne = JSON.parse(JSON.stringify(q));
          return ne[le.format.disabled] = !A.includes(ne[V]) || ne[le.format.disabled], ne;
        }) : R = R.map((q) => {
          const ne = JSON.parse(JSON.stringify(q));
          return ne[le.format.disabled] = A.includes(ne[V]) || ne[le.format.disabled], ne;
        });
      }
      U.list = R;
    };
    onMounted(() => {
      u != null && u.value || v();
    });
    const P = computed(() => {
      const R = {};
      return Object.entries(t).forEach(([C, V]) => {
        const $ = ToKebabCase(C);
        if (!$.startsWith("checkbox-") && !$.startsWith("on-checkbox-")) {
          const A = ToCamelCase($);
          R[A] = V;
        }
      }), R;
    }), G = computed(() => {
      const R = {};
      return Object.entries(t).forEach(([C, V]) => {
        const $ = ToKebabCase(C);
        if ($.startsWith("checkbox-group-") || $.startsWith("on-checkbox-group-")) {
          const A = ToCamelCase($.replace("checkbox-group-", ""));
          R[A] = V;
        }
      }), R;
    }), Q = computed(() => {
      const R = {};
      return Object.entries(t).forEach(([C, V]) => {
        const $ = ToKebabCase(C);
        if ($.startsWith("checkbox-") && !$.startsWith("checkbox-group-") || $.startsWith("on-checkbox-") && !$.startsWith("on-checkbox-group-")) {
          const A = ToCamelCase($.replace("checkbox-", ""));
          R[A] = V;
        }
      }), R;
    }), I = computed(() => {
      const R = {};
      return Object.entries(n).forEach(([C, V]) => {
        if (C.startsWith("checkbox-") && !C.startsWith("checkbox-group-")) {
          const $ = C.replace("checkbox-", "");
          R[$] = {
            originalName: C,
            slotContent: V
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), R;
    }), w = ref(null), M = () => w.value, K = ref(null), E = () => K.value, ae = ref([]);
    return r({ getVanFieldRef: M, getVanCheckboxGroupRef: E, getVanCheckboxRefs: () => ae.value }), (R, C) => (openBlock(), createBlock(unref(Field$1), mergeProps({
      ref_key: "VanFieldRef",
      ref: w,
      class: "van-checkbox-dict van-cell-dict"
    }, P.value, {
      readonly: "",
      disabled: e.disabled,
      required: e.required
    }), createSlots({
      input: withCtx(() => [
        createVNode(unref(CheckboxGroup), mergeProps({
          ref_key: "VanCheckboxGroupRef",
          ref: K,
          modelValue: unref(L),
          "onUpdate:modelValue": C[0] || (C[0] = (V) => isRef(L) ? L.value = V : L = V),
          shape: unref(i),
          disabled: !S.value
        }, G.value, {
          onChange: m,
          direction: unref(c)
        }), {
          default: withCtx(() => [
            (openBlock(!0), createElementBlock(Fragment, null, renderList(U.list, (V, $) => (openBlock(), createBlock(unref(Checkbox$1), mergeProps({
              ref_for: !0,
              ref: (A) => {
                A && (ae.value[$] = A);
              }
            }, Q.value, {
              disabled: V[unref(le).format.disabled],
              name: V[unref(le).format.value],
              key: V[unref(le).format.value],
              label: V[unref(le).format.value]
            }), createSlots({
              default: withCtx(() => [
                createTextVNode(toDisplayString(V[unref(le).format.label]), 1)
              ]),
              _: 2
            }, [
              renderList(I.value, (A, q, ne) => ({
                name: q,
                fn: withCtx((de) => [
                  renderSlot(R.$slots, A.originalName, mergeProps({ key: ne }, de))
                ])
              }))
            ]), 1040, ["disabled", "name", "label"]))), 128))
          ]),
          _: 3
        }, 16, ["modelValue", "shape", "disabled", "direction"])
      ]),
      _: 2
    }, [
      renderList(R.$slots, (V, $, A) => ({
        name: $,
        fn: withCtx((q) => [
          $.startsWith("checkbox-") ? createCommentVNode("", !0) : renderSlot(R.$slots, $, normalizeProps(mergeProps({ key: 0 }, q)))
        ])
      }))
    ]), 1040, ["disabled", "required"]));
  }
});
_sfc_main$l.install = function(e, r = "Dict") {
  const s = _sfc_main$l.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$l);
};
const __vite_glob_0_9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$l
}, Symbol.toStringTag, { value: "Module" })), _sfc_main$k = /* @__PURE__ */ Object.assign({
  name: "bu-date-picker",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "date-picker",
  props: {
    minDate: {
      type: [String, Date, Number],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = (/* @__PURE__ */ new Date()).getDate();
        return new Date(e - 10, r, s);
      }
    },
    maxDate: {
      type: [String, Date, Number],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = (/* @__PURE__ */ new Date()).getDate();
        return new Date(e + 10, r, s);
      }
    }
  },
  setup(e, { expose: r }) {
    const s = e, t = computed(() => new Date(s.minDate)), n = computed(() => new Date(s.maxDate)), a = ref(null);
    return r({
      confirm: () => {
        var i;
        (i = a.value) == null || i.confirm();
      },
      getSelectedDate: () => {
        var i;
        return ((i = a.value) == null ? void 0 : i.getSelectedDate()) ?? null;
      }
      // 若需直接暴露底层实例，也可添加：pickerRef
    }), (i, u) => (openBlock(), createBlock(unref(DatePicker$1), mergeProps({
      ref_key: "pickerRef",
      ref: a
    }, i.$attrs, {
      minDate: t.value,
      maxDate: n.value
    }), createSlots({ _: 2 }, [
      renderList(i.$slots, (f, y, O) => ({
        name: y,
        fn: withCtx((_) => [
          renderSlot(i.$slots, y, mergeProps({ key: O }, _))
        ])
      }))
    ]), 1040, ["minDate", "maxDate"]));
  }
}), _hoisted_1$a = ["id"], _hoisted_2$7 = { class: "confirm-text" }, _sfc_main$j = /* @__PURE__ */ Object.assign({
  name: "DictDate",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    // 无数据时 打开 最开始显示的日期
    defaultDate: {
      type: [Date, Number, String],
      default: () => /* @__PURE__ */ new Date()
    },
    minDate: {
      type: [Date, Number, String],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = (/* @__PURE__ */ new Date()).getDate();
        return new Date(e - 10, r, s);
      }
    },
    maxDate: {
      type: [Date, Number, String],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = (/* @__PURE__ */ new Date()).getDate();
        return new Date(e + 10, r, s);
      }
    },
    // field是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // field是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    // svalue是否要和showValue一致
    sameInput: {
      type: Boolean,
      default: !0
    },
    datePickerTitle: {
      type: String,
      default: ""
    },
    spacer: {
      type: String,
      default: "-"
    },
    popupRound: {
      type: Boolean,
      default: !0
    },
    popupPosition: {
      type: String,
      default: "bottom",
      validator(e) {
        return ["top", "bottom", "left", "right", "center"].includes(e);
      }
    },
    // 展示右边箭头
    showArrow: {
      type: Boolean,
      default: !0
    },
    // 是否展示清理
    clearable: {
      type: Boolean,
      default: !1
    },
    datePickerColumnsType: {
      type: Array,
      default: ["year", "month", "day"],
      validate(e) {
        let r = ["year", "month", "day"];
        return e.some((s) => !r.includes(s));
      }
    },
    datePickerConfirmButtonText: {
      type: String,
      default: ""
    },
    datePickerCancelButtonText: {
      type: String,
      default: ""
    },
    foreverLabel: {
      type: String,
      default: "永久"
    },
    foreverValue: {
      default: "forever"
    },
    //是否展示永久按钮
    showForever: {
      type: Boolean,
      default: !1
    },
    //日期过滤格式
    format: {
      type: String,
      default: ""
    },
    valueFormat: {
      type: String,
      default: ""
    },
    //默认值
    defaultVal: {
      type: [String, Number],
      default: null
    },
    // 默认值是否开启 校验 不可编辑时才显示
    openDefaultValJudge: {
      type: Boolean,
      default: !0
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "forever", "date-picker-cancel", "dictChange", "date-picker-confirm"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = s, l = ref(""), c = ref(!1), i = ref(""), u = ref([]);
    let f = ref(!1);
    const y = e, { openDefaultValJudge: O, defaultDate: _, minDate: p, maxDate: N, inheritStyle: k, inheritClass: L, sameInput: x, datePickerConfirmButtonText: U, datePickerCancelButtonText: le, datePickerTitle: J, spacer: j, popupRound: te, popupPosition: z, showArrow: H, clearable: S, datePickerColumnsType: m, foreverLabel: v, foreverValue: P, showForever: G, format: Q, valueFormat: I, defaultVal: w, modelValue: M } = toRefs(y), K = inject(FORM_KEY, null), E = (ie) => {
      if (isDef(y[ie]))
        return y[ie];
      if (K && isDef(K.props[ie]))
        return K.props[ie];
    }, ae = (ie) => {
      const ce = V.value && O.value ? "" : w.value;
      if (ie.length === 0) {
        l.value = i.value = ce;
        return;
      }
      const { dateFormatVal: he, resultDate: pe } = Z(ie);
      l.value = FormatDate(pe, he, ce), x.value ? i.value = l.value : I.value ? i.value = FormatDate(pe, I.value, ce) : i.value = new Date(pe);
    }, Z = (ie) => {
      const ce = (/* @__PURE__ */ new Date()).getFullYear().toString(), he = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), pe = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), Se = {
        year: ce,
        month: he,
        day: pe
      };
      let ke = [];
      const Ae = {
        year: "yyyy",
        month: "MM",
        day: "dd"
      };
      m.value.forEach((Ee, Ne) => {
        Se[Ee] = ie && ie[Ne] || Se[Ee], ke.push(Ae[Ee]);
      });
      const Pe = Q.value || ke.join(j.value), xe = `${Se.year}/${Se.month}/${Se.day}`;
      return { dateFormatVal: Pe, resultDate: xe };
    }, R = () => {
      const ie = new Date(p.value).getTime(), ce = new Date(N.value).getTime(), he = new Date(_.value).getTime();
      let pe = _.value;
      he < ie ? pe = ie : he > ce && (pe = ce);
      const Se = FormatDate(pe, "yyyyMMdd"), ke = [];
      return m.value.forEach((Ae, Pe) => {
        Ae === "year" && ke.push(Se.substr(0, 4)), Ae === "month" && ke.push(Se.substr(4, 2)), Ae === "day" && ke.push(Se.substr(6, 2));
      }), ke;
    }, C = async (ie) => {
      if (ie === P.value) {
        u.value = R(), l.value = v.value;
        return;
      }
      const ce = V.value && O.value ? "" : w.value;
      if (!ie || ie === ce) {
        u.value = R(), l.value = ce;
        return;
      }
      const { dateFormatVal: he } = Z(), pe = x.value ? ie : FormatDate(ie, he, ce), Se = [];
      if (m.value.forEach((ke, Ae) => {
        if (ke === "year") {
          const Pe = he.indexOf("yyyy");
          Se.push(pe.substr(Pe, 4));
        }
        if (ke === "month") {
          const Pe = he.indexOf("MM");
          Se.push(pe.substr(Pe, 2));
        }
        if (ke === "day") {
          const Pe = he.indexOf("dd");
          Se.push(pe.substr(Pe, 2));
        }
      }), u.value = Se, x.value)
        l.value = ie;
      else {
        const { dateFormatVal: ke, resultDate: Ae } = Z(Se);
        l.value = FormatDate(Ae, ke, ce);
      }
    }, V = computed(() => {
      const ie = !!E("disabled"), ce = !!E("readonly");
      return !(ie || ce);
    });
    watch(() => M, (ie) => {
      i.value = ie.value, C(ie.value);
    }, {
      immediate: !0,
      deep: !0
    }), watch(i, (ie, ce) => {
      ie !== ce && a("update:modelValue", ie);
    }), watch(c, async (ie) => {
      ie || (f.value = !0, ye.value.confirm()), await nextTick(), C(i.value);
    });
    const $ = () => {
      V.value && (c.value = !0);
    }, A = async (ie) => {
      if (f.value) {
        f.value = !1;
        return;
      }
      ae(ie.selectedValues), c.value = !1, setTimeout(() => {
        a("dictChange", i.value), a("date-picker-confirm", ie);
      }, 0);
    }, q = () => {
      c.value = !1, a("date-picker-cancel");
    }, ne = async () => {
      i.value = P.value, l.value = v.value, c.value = !1, u.value = R(), await nextTick(), setTimeout(() => {
        a("dictChange", i.value), a("forever", P.value);
      }, 0);
    }, de = async () => {
      i.value = "", await nextTick(), a("dictChange", "");
    }, ee = computed(() => {
      const ie = t.arrowDirection || t["arrow-direction"];
      return ie ? `arrow-${ie}` : "arrow";
    }), De = computed(() => {
      const ie = {};
      return Object.entries(n).forEach(([ce, he]) => {
        if (ce.startsWith("date-picker-")) {
          const pe = ce.replace("date-picker-", "");
          ie[pe] = {
            originalName: ce,
            slotContent: he
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), ie;
    }), _e = computed(() => {
      const ie = {};
      return Object.entries(n).forEach(([ce, he]) => {
        if (ce.startsWith("popup-")) {
          const pe = ce.replace("popup-", "");
          ie[pe] = {
            originalName: ce,
            slotContent: he
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), ie;
    }), Ve = computed(() => {
      const ie = {};
      return Object.entries(t).forEach(([ce, he]) => {
        const pe = ToKebabCase(ce);
        if (pe.startsWith("date-picker-") || pe.startsWith("on-date-picker-")) {
          const Se = ToCamelCase(pe.replace("date-picker-", ""));
          ie[Se] = he;
        }
      }), ie;
    }), Fe = computed(() => {
      const ie = {};
      return Object.entries(t).forEach(([ce, he]) => {
        const pe = ToKebabCase(ce);
        if (pe.startsWith("popup-") || pe.startsWith("on-popup-")) {
          const Se = ToCamelCase(pe.replace("popup-", ""));
          ie[Se] = he;
        }
      }), ie;
    }), Ce = computed(() => {
      const ie = {};
      return Object.entries(t).forEach(([ce, he]) => {
        const pe = ToKebabCase(ce);
        if (!pe.startsWith("date-picker-") && !pe.startsWith("on-date-picker-") && !pe.startsWith("popup-") && !pe.startsWith("on-popup-")) {
          const Se = ToCamelCase(pe);
          let ke = !1;
          L.value || (pe === "class" ? ke = !0 : pe === "field-class" && (ie.class = he, ke = !0)), !ke && !k.value && (pe === "style" ? ke = !0 : pe === "field-style" && (ie.style = he, ke = !0)), ke || (ie[Se] = he);
        }
      }), ie;
    }), $e = ref(null), Oe = () => $e.value, ue = ref(null), ve = () => ue.value, ye = ref(null);
    return r({ getVanFieldRef: Oe, getVanPopupRef: ve, getVanDatePickerRef: () => ye.value }), (ie, ce) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-date-picker-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", ie.$attrs.class]),
      style: normalizeStyle(ie.$attrs.style),
      id: ie.$attrs.id
    }, [
      createVNode(unref(Field$1), mergeProps({
        ref_key: "VanFieldRef",
        ref: $e
      }, Ce.value, {
        readonly: "",
        disabled: e.disabled,
        required: e.required,
        "is-link": V.value && unref(H),
        modelValue: l.value,
        "onUpdate:modelValue": ce[0] || (ce[0] = (he) => l.value = he),
        onClick: $
      }), createSlots({ _: 2 }, [
        renderList(ie.$slots, (he, pe, Se) => ({
          name: pe,
          fn: withCtx((ke) => [
            !pe.startsWith("popup-") && !pe.startsWith("date-picker-") ? renderSlot(ie.$slots, pe, mergeProps({ key: Se }, ke), void 0, !0) : createCommentVNode("", !0)
          ])
        })),
        V.value ? {
          name: "right-icon",
          fn: withCtx(() => [
            i.value && unref(S) ? (openBlock(), createBlock(unref(Icon), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: withModifiers(de, ["stop"])
            })) : withDirectives((openBlock(), createBlock(unref(Icon), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: ee.value,
              name: ee.value
            }, null, 8, ["name"])), [
              [vShow, !unref(H)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["disabled", "required", "is-link", "modelValue"]),
      createVNode(unref(Popup), mergeProps({
        ref_key: "VanPopupRef",
        ref: ue,
        show: c.value,
        "onUpdate:show": ce[2] || (ce[2] = (he) => c.value = he)
      }, Fe.value, {
        round: unref(te),
        position: unref(z)
      }), createSlots({
        default: withCtx(() => [
          createVNode(_sfc_main$k, mergeProps({
            ref_key: "VanDatePickerRef",
            ref: ye,
            modelValue: u.value,
            "onUpdate:modelValue": ce[1] || (ce[1] = (he) => u.value = he)
          }, Ve.value, {
            "min-date": unref(p),
            "max-date": unref(N),
            columnsType: unref(m),
            title: unref(J) || ie.$attrs.title,
            cancelButtonText: unref(le) || ie.$attrs.cancelButtonText || ie.$attrs["cancel-button-text"] || "取消",
            onCancel: q,
            onConfirm: A
          }), createSlots({
            confirm: withCtx(() => [
              unref(G) ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: "forever-select",
                onClick: withModifiers(ne, ["stop"])
              }, [
                createElementVNode("span", null, toDisplayString(unref(v)), 1)
              ])) : createCommentVNode("", !0),
              createElementVNode("div", _hoisted_2$7, [
                createElementVNode("span", null, toDisplayString(unref(U) || ie.$attrs.confirmButtonText || ie.$attrs["confirm-button-text"] || "确定"), 1)
              ])
            ]),
            _: 2
          }, [
            renderList(De.value, (he, pe, Se) => ({
              name: pe,
              fn: withCtx((ke) => [
                renderSlot(ie.$slots, he.originalName, mergeProps({ key: Se }, ke), void 0, !0)
              ])
            }))
          ]), 1040, ["modelValue", "min-date", "max-date", "columnsType", "title", "cancelButtonText"])
        ]),
        _: 2
      }, [
        renderList(_e.value, (he, pe, Se) => ({
          name: pe,
          fn: withCtx((ke) => [
            renderSlot(ie.$slots, he.originalName, mergeProps({ key: Se }, ke), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ], 14, _hoisted_1$a));
  }
}), DictDate = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["__scopeId", "data-v-73bc9e07"]]);
DictDate.install = function(e, r = "Dict") {
  const s = DictDate.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, DictDate);
};
const __vite_glob_0_10 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: DictDate
}, Symbol.toStringTag, { value: "Module" })), _hoisted_1$9 = ["id"], _hoisted_2$6 = { class: "confirm-text" }, _sfc_main$i = /* @__PURE__ */ Object.assign({
  name: "DictTime",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    // field是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // field是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    // svalue是否要和showValue一致
    sameInput: {
      type: Boolean,
      default: !0
    },
    timePickerTitle: {
      type: String,
      default: ""
    },
    spacer: {
      type: String,
      default: ":"
    },
    popupRound: {
      type: Boolean,
      default: !0
    },
    popupPosition: {
      type: String,
      default: "bottom",
      validator(e) {
        return ["top", "bottom", "left", "right", "center"].includes(e);
      }
    },
    // 展示右边箭头
    showArrow: {
      type: Boolean,
      default: !0
    },
    // 是否展示清理
    clearable: {
      type: Boolean,
      default: !1
    },
    timePickerColumnsType: {
      type: Array,
      default: ["hour", "minute"],
      validate(e) {
        let r = ["hour", "minute", "second"];
        return e.some((s) => !r.includes(s));
      }
    },
    timePickerConfirmButtonText: {
      type: String,
      default: ""
    },
    timePickerCancelButtonText: {
      type: String,
      default: ""
    },
    foreverLabel: {
      type: String,
      default: "永久"
    },
    foreverValue: {
      default: "forever"
    },
    //是否展示永久按钮
    showForever: {
      type: Boolean,
      default: !1
    },
    //日期过滤格式
    format: {
      type: String
    },
    valueFormat: {
      type: String,
      default: ""
    },
    //默认值
    defaultVal: {
      type: [String, Number],
      default: null
    },
    // 默认值是否开启 校验 不可编辑时才显示
    openDefaultValJudge: {
      type: Boolean,
      default: !0
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "forever", "time-picker-cancel", "dictChange", "time-picker-confirm"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = s, l = ref(""), c = ref(!1), i = ref(""), u = ref([]);
    let f = ref(!1);
    const y = e, { openDefaultValJudge: O, inheritStyle: _, inheritClass: p, sameInput: N, timePickerConfirmButtonText: k, timePickerCancelButtonText: L, timePickerTitle: x, spacer: U, popupRound: le, popupPosition: J, showArrow: j, clearable: te, timePickerColumnsType: z, foreverLabel: H, foreverValue: S, showForever: m, format: v, valueFormat: P, defaultVal: G, modelValue: Q } = toRefs(y), I = inject(FORM_KEY, null), w = (ue) => {
      if (isDef(y[ue]))
        return y[ue];
      if (I && isDef(I.props[ue]))
        return I.props[ue];
    }, M = (ue) => {
      const ve = ae.value && O.value ? "" : G.value;
      if (ue.length === 0) {
        l.value = i.value = ve;
        return;
      }
      const { timeFormatVal: ye, resultDate: ge } = K(ue);
      l.value = FormatDate(ge, ye, ve), N.value ? i.value = l.value : P.value ? i.value = FormatDate(ge, P.value, ve) : i.value = new Date(ge);
    }, K = (ue) => {
      const ve = (/* @__PURE__ */ new Date()).getFullYear().toString(), ye = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), ge = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), ie = {
        year: ve,
        month: ye,
        day: ge,
        hour: "00",
        minute: "00",
        second: "00"
      };
      let ce = [];
      const he = {
        hour: "hh",
        minute: "mm",
        second: "ss"
      };
      z.value.forEach((ke, Ae) => {
        ie[ke] = ue && ue[Ae] || ie[ke], ce.push(he[ke]);
      });
      const pe = v.value || ce.join(U.value), Se = `${ie.year}/${ie.month}/${ie.day} ${ie.hour}:${ie.minute}:${ie.second}`;
      return { timeFormatVal: pe, resultDate: Se };
    }, E = async (ue) => {
      if (ue === S.value) {
        u.value = [], l.value = H.value;
        return;
      }
      const ve = ae.value && O.value ? "" : G.value;
      if (!ue || ue === ve) {
        u.value = [], l.value = ve;
        return;
      }
      const { timeFormatVal: ye } = K(), ge = N.value ? ue : FormatDate(ue, ye, ve), ie = [];
      if (z.value.forEach((ce, he) => {
        if (ce === "hour") {
          const pe = ye.indexOf("hh");
          ie.push(ge.substr(pe, 2));
        }
        if (ce === "minute") {
          const pe = ye.indexOf("mm");
          ie.push(ge.substr(pe, 2));
        }
        if (ce === "second") {
          const pe = ye.indexOf("ss");
          ie.push(ge.substr(pe, 2));
        }
      }), u.value = ie, N.value)
        l.value = ue;
      else {
        const { timeFormatVal: ce, resultDate: he } = K(ie);
        l.value = FormatDate(he, ce, ve);
      }
    }, ae = computed(() => {
      const ue = !!w("disabled"), ve = !!w("readonly");
      return !(ue || ve);
    });
    watch(() => Q, (ue) => {
      i.value = ue.value, E(ue.value);
    }, {
      immediate: !0,
      deep: !0
    }), watch(i, (ue, ve) => {
      ue !== ve && a("update:modelValue", ue);
    }), watch(c, async (ue) => {
      ue || (f.value = !0, $e.value.confirm()), await nextTick(), E(i.value);
    });
    const Z = () => {
      ae.value && (c.value = !0);
    }, R = async (ue) => {
      if (f.value) {
        f.value = !1;
        return;
      }
      M(ue.selectedValues), c.value = !1, setTimeout(() => {
        a("dictChange", i.value), a("time-picker-confirm", ue);
      }, 0);
    }, C = () => {
      c.value = !1, a("time-picker-cancel");
    }, V = async () => {
      i.value = S.value, l.value = H.value, c.value = !1, u.value = [], await nextTick(), setTimeout(() => {
        a("dictChange", i.value), a("forever", S.value);
      }, 0);
    }, $ = async () => {
      i.value = "", await nextTick(), a("dictChange", "");
    }, A = computed(() => {
      const ue = t.arrowDirection || t["arrow-direction"];
      return ue ? `arrow-${ue}` : "arrow";
    }), q = computed(() => {
      const ue = {};
      return Object.entries(n).forEach(([ve, ye]) => {
        if (ve.startsWith("time-picker-")) {
          const ge = ve.replace("time-picker-", "");
          ue[ge] = {
            originalName: ve,
            slotContent: ye
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), ue;
    }), ne = computed(() => {
      const ue = {};
      return Object.entries(n).forEach(([ve, ye]) => {
        if (ve.startsWith("popup-")) {
          const ge = ve.replace("popup-", "");
          ue[ge] = {
            originalName: ve,
            slotContent: ye
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), ue;
    }), de = computed(() => {
      const ue = {};
      return Object.entries(t).forEach(([ve, ye]) => {
        const ge = ToKebabCase(ve);
        if (ge.startsWith("time-picker-") || ge.startsWith("on-time-picker-")) {
          const ie = ToCamelCase(ge.replace("time-picker-", ""));
          ue[ie] = ye;
        }
      }), ue;
    }), ee = computed(() => {
      const ue = {};
      return Object.entries(t).forEach(([ve, ye]) => {
        const ge = ToKebabCase(ve);
        if (ge.startsWith("popup-") || ge.startsWith("on-popup-")) {
          const ie = ToCamelCase(ge.replace("popup-", ""));
          ue[ie] = ye;
        }
      }), ue;
    }), De = computed(() => {
      const ue = {};
      return Object.entries(t).forEach(([ve, ye]) => {
        const ge = ToKebabCase(ve);
        if (!ge.startsWith("time-picker-") && !ge.startsWith("on-time-picker-") && !ge.startsWith("popup-") && !ge.startsWith("on-popup-")) {
          const ie = ToCamelCase(ge);
          let ce = !1;
          p.value || (ge === "class" ? ce = !0 : ge === "field-class" && (ue.class = ye, ce = !0)), !ce && !_.value && (ge === "style" ? ce = !0 : ge === "field-style" && (ue.style = ye, ce = !0)), ce || (ue[ie] = ye);
        }
      }), ue;
    }), _e = ref(null), Ve = () => _e.value, Fe = ref(null), Ce = () => Fe.value, $e = ref(null);
    return r({ getVanFieldRef: Ve, getVanPopupRef: Ce, getVanTimePickerRef: () => $e.value }), (ue, ve) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-time-picker-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", ue.$attrs.class]),
      style: normalizeStyle(ue.$attrs.style),
      id: ue.$attrs.id
    }, [
      createVNode(unref(Field$1), mergeProps({
        ref_key: "VanFieldRef",
        ref: _e
      }, De.value, {
        readonly: "",
        disabled: e.disabled,
        required: e.required,
        "is-link": ae.value && unref(j),
        modelValue: l.value,
        "onUpdate:modelValue": ve[0] || (ve[0] = (ye) => l.value = ye),
        onClick: Z
      }), createSlots({ _: 2 }, [
        renderList(ue.$slots, (ye, ge, ie) => ({
          name: ge,
          fn: withCtx((ce) => [
            !ge.startsWith("popup-") && !ge.startsWith("time-picker-") ? renderSlot(ue.$slots, ge, mergeProps({ key: ie }, ce), void 0, !0) : createCommentVNode("", !0)
          ])
        })),
        ae.value ? {
          name: "right-icon",
          fn: withCtx(() => [
            i.value && unref(te) ? (openBlock(), createBlock(unref(Icon), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: withModifiers($, ["stop"])
            })) : withDirectives((openBlock(), createBlock(unref(Icon), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: A.value,
              name: A.value
            }, null, 8, ["name"])), [
              [vShow, !unref(j)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["disabled", "required", "is-link", "modelValue"]),
      createVNode(unref(Popup), mergeProps({
        ref_key: "VanPopupRef",
        ref: Fe,
        show: c.value,
        "onUpdate:show": ve[2] || (ve[2] = (ye) => c.value = ye)
      }, ee.value, {
        round: unref(le),
        position: unref(J)
      }), createSlots({
        default: withCtx(() => [
          createVNode(unref(TimePicker), mergeProps({
            ref_key: "VanTimePickerRef",
            ref: $e,
            modelValue: u.value,
            "onUpdate:modelValue": ve[1] || (ve[1] = (ye) => u.value = ye)
          }, de.value, {
            columnsType: unref(z),
            title: unref(x) || ue.$attrs.title,
            cancelButtonText: unref(L) || ue.$attrs.cancelButtonText || ue.$attrs["cancel-button-text"] || "取消",
            onCancel: C,
            onConfirm: R
          }), createSlots({
            confirm: withCtx(() => [
              unref(m) ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: "forever-select",
                onClick: withModifiers(V, ["stop"])
              }, [
                createElementVNode("span", null, toDisplayString(unref(H)), 1)
              ])) : createCommentVNode("", !0),
              createElementVNode("div", _hoisted_2$6, [
                createElementVNode("span", null, toDisplayString(unref(k) || ue.$attrs.confirmButtonText || ue.$attrs["confirm-button-text"] || "确定"), 1)
              ])
            ]),
            _: 2
          }, [
            renderList(q.value, (ye, ge, ie) => ({
              name: ge,
              fn: withCtx((ce) => [
                renderSlot(ue.$slots, ye.originalName, mergeProps({ key: ie }, ce), void 0, !0)
              ])
            }))
          ]), 1040, ["modelValue", "columnsType", "title", "cancelButtonText"])
        ]),
        _: 2
      }, [
        renderList(ne.value, (ye, ge, ie) => ({
          name: ge,
          fn: withCtx((ce) => [
            renderSlot(ue.$slots, ye.originalName, mergeProps({ key: ie }, ce), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ], 14, _hoisted_1$9));
  }
}), dictComponent$7 = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["__scopeId", "data-v-3dba21ca"]]), _hoisted_1$8 = ["id"], _hoisted_2$5 = {
  key: 2,
  class: "confirm-text"
}, _sfc_main$h = /* @__PURE__ */ Object.assign({
  name: "DictDatetime",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    // 无数据时 打开 最开始显示的日期
    defaultDate: {
      type: [Date, Number, String],
      default: () => /* @__PURE__ */ new Date()
    },
    minDate: {
      type: [Date, Number, String],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = (/* @__PURE__ */ new Date()).getDate();
        return new Date(e - 10, r, s);
      }
    },
    maxDate: {
      type: [Date, Number, String],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = (/* @__PURE__ */ new Date()).getDate();
        return new Date(e + 10, r, s);
      }
    },
    beforeNextStep: {},
    // field是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // field是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    sameInput: {
      type: Boolean,
      default: !0
    },
    valueFormat: {
      type: String,
      default: ""
    },
    pickerGroupTitle: {
      type: String,
      default: ""
    },
    dateSpacer: {
      type: String,
      default: "-"
    },
    timeSpacer: {
      type: String,
      default: ":"
    },
    pickerGroupTabs: {
      type: Array,
      default: () => ["选择日期", "选择时间"]
    },
    pickerGroupNextStepText: {
      type: String,
      default: ""
    },
    popupRound: {
      type: Boolean,
      default: !0
    },
    popupPosition: {
      type: String,
      default: "bottom",
      validator(e) {
        return ["top", "bottom", "left", "right", "center"].includes(e);
      }
    },
    // 展示右边箭头
    showArrow: {
      type: Boolean,
      default: !0
    },
    // 是否展示清理
    clearable: {
      type: Boolean,
      default: !1
    },
    timePickerColumnsType: {
      type: Array,
      default: ["hour", "minute"],
      validate(e) {
        let r = ["hour", "minute", "second"];
        return e.some((s) => !r.includes(s));
      }
    },
    datePickerColumnsType: {
      type: Array,
      default: ["year", "month", "day"],
      validate(e) {
        let r = ["year", "month", "day"];
        return e.some((s) => !r.includes(s));
      }
    },
    pickerGroupConfirmButtonText: {
      type: String,
      default: ""
    },
    pickerGroupCancelButtonText: {
      type: String,
      default: ""
    },
    foreverLabel: {
      type: String,
      default: "永久"
    },
    foreverValue: {
      default: "forever"
    },
    //是否展示永久按钮
    showForever: {
      type: Boolean,
      default: !1
    },
    //日期过滤格式
    dateFormat: {
      type: String
    },
    //日期过滤格式
    timeFormat: {
      type: String
    },
    formatSpacer: {
      type: String,
      default: ","
    },
    format: {
      type: [String, Array]
    },
    //默认值
    defaultVal: {
      type: [String, Number],
      default: null
    },
    // 默认值是否开启 校验 不可编辑时才显示
    openDefaultValJudge: {
      type: Boolean,
      default: !0
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "forever", "picker-group-cancel", "picker-group-tab-change", "picker-group-confirm"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = s, l = ref(""), c = ref(!1), i = ref(""), u = ref([]), f = ref([]), y = ref(0), O = e, { openDefaultValJudge: _, defaultDate: p, minDate: N, maxDate: k, beforeNextStep: L, inheritStyle: x, inheritClass: U, sameInput: le, valueFormat: J, pickerGroupConfirmButtonText: j, pickerGroupCancelButtonText: te, pickerGroupNextStepText: z, pickerGroupTitle: H, dateSpacer: S, timeSpacer: m, popupRound: v, popupPosition: P, showArrow: G, clearable: Q, timePickerColumnsType: I, datePickerColumnsType: w, foreverLabel: M, foreverValue: K, showForever: E, dateFormat: ae, timeFormat: Z, formatSpacer: R, format: C, defaultVal: V, modelValue: $ } = toRefs(O), A = inject(FORM_KEY, null), q = (D) => {
      if (isDef(O[D]))
        return O[D];
      if (A && isDef(A.props[D]))
        return A.props[D];
    }, ne = () => {
      const D = new Date(N.value).getTime(), o = new Date(k.value).getTime(), d = new Date(p.value).getTime();
      let b = p.value;
      d < D ? b = D : d > o && (b = o);
      const T = FormatDate(b, "yyyyMMdd"), X = [];
      return w.value.forEach((se, be) => {
        se === "year" && X.push(T.substr(0, 4)), se === "month" && X.push(T.substr(4, 2)), se === "day" && X.push(T.substr(6, 2));
      }), X;
    }, de = async (D) => {
      if (D === K.value)
        return u.value = ne(), M.value;
      const o = Ve.value && _.value ? "" : V.value;
      if (!D || D === o)
        return f.value = [], o;
      const { timeFormatVal: d } = ee(), X = (le.value ? D : await FormatDate(D, "yyyy/MM/dd " + d, o)).split(" ")[1], se = [];
      I.value.forEach((Te, Y) => {
        if (Te === "hour") {
          const re = d.indexOf("hh");
          se.push(X.substr(re, 2));
        }
        if (Te === "minute") {
          const re = d.indexOf("mm");
          se.push(X.substr(re, 2));
        }
        if (Te === "second") {
          const re = d.indexOf("ss");
          se.push(X.substr(re, 2));
        }
      }), f.value = se;
      let be = X;
      if (le.value) {
        const { timeFormatVal: Te, resultDate: Y } = ee(se);
        be = await FormatDate(Y, Te, o);
      }
      return be;
    }, ee = (D) => {
      const o = (/* @__PURE__ */ new Date()).getFullYear().toString(), d = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), b = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), T = {
        year: o,
        month: d,
        day: b,
        hour: "00",
        minute: "00",
        second: "00"
      };
      let X = [];
      const se = {
        hour: "hh",
        minute: "mm",
        second: "ss"
      };
      I.value.forEach((Y, re) => {
        T[Y] = D && D[re] || T[Y], X.push(se[Y]);
      });
      let be = "";
      C.value ? be = (Array.isArray(C.value) ? C.value : C.value.split(R.value))[1] : be = Z.value || X.join(m.value);
      const Te = `${T.year}/${T.month}/${T.day} ${T.hour}:${T.minute}:${T.second}`;
      return { timeFormatVal: be, resultDate: Te };
    }, De = async (D) => {
      if (D === K.value)
        return u.value = ne(), l.value = M.value, M.value;
      const o = Ve.value && _.value ? "" : V.value;
      if (!D || D === o)
        return u.value = ne(), l.value = o, o;
      const { dateFormatVal: d } = _e(), X = (le.value ? D : await FormatDate(D, d + " hh:mm:ss", o)).split(" ")[0], se = [];
      w.value.forEach((Te, Y) => {
        if (Te === "year") {
          const re = d.indexOf("yyyy");
          se.push(X.substr(re, 4));
        }
        if (Te === "month") {
          const re = d.indexOf("MM");
          se.push(X.substr(re, 2));
        }
        if (Te === "day") {
          const re = d.indexOf("dd");
          se.push(X.substr(re, 2));
        }
      }), u.value = se;
      let be = X;
      if (le.value) {
        const { dateFormatVal: Te, resultDate: Y } = _e(se);
        be = await FormatDate(Y, Te, o);
      }
      return be;
    }, _e = (D) => {
      const o = (/* @__PURE__ */ new Date()).getFullYear().toString(), d = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), b = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), T = {
        year: o,
        month: d,
        day: b
      };
      let X = [];
      const se = {
        year: "yyyy",
        month: "MM",
        day: "dd"
      };
      w.value.forEach((Y, re) => {
        T[Y] = D && D[re] || T[Y], X.push(se[Y]);
      });
      let be = "";
      C.value ? be = (Array.isArray(C.value) ? C.value : C.value.split(R.value))[0] : be = ae.value || X.join(S.value);
      const Te = `${T.year}/${T.month}/${T.day}`;
      return { dateFormatVal: be, resultDate: Te };
    }, Ve = computed(() => {
      const D = !!q("disabled"), o = !!q("readonly");
      return !(D || o);
    });
    watch(() => $, async (D) => {
      i.value = D.value;
      const o = await De(D.value), d = await de(D.value), b = Ve.value && _.value ? "" : V.value;
      o === b || d === b || o === M.value || d === M.value ? l.value = o ?? d : l.value = o + " " + d;
    }, {
      immediate: !0,
      deep: !0
    }), watch(i, (D, o) => {
      D !== o && a("update:modelValue", D);
    }), watch(c, async (D) => {
      await nextTick(), D || (y.value = 0, Re.value && Re.value.confirm(), F.value && F.value.confirm());
      const o = Ve.value && _.value ? "" : V.value, d = await De(i.value), b = await de(i.value);
      d === o || b === o || d === M.value || b === M.value ? l.value = d ?? b : l.value = d + " " + b;
    }), watch(y, async (D, o) => {
      if (o === 0 && (Re.value && Re.value.confirm(), L.value)) {
        const T = await new Promise((X) => setTimeout(() => {
          const se = _e(u.value);
          X(se);
        }, 0));
        await L.value(T);
      }
      o === 1 && F.value && F.value.confirm();
      const { dateFormatVal: d, resultDate: b } = _e(u.value);
      a("picker-group-tab-change", { tabIndex: D, dateFormatVal: d, resultDate: b });
    });
    const Fe = () => {
      Ve.value && (c.value = !0);
    }, Ce = async (D) => {
      const o = Ve.value && _.value ? "" : V.value, { dateFormatVal: d, resultDate: b } = _e(D[0].selectedValues), { timeFormatVal: T, resultDate: X } = ee(D[1].selectedValues), se = await FormatDate(b, d, o), be = await FormatDate(X, T, o);
      if (le.value)
        i.value = se + " " + be;
      else {
        const Te = b.split(" ")[0], Y = X.split(" ")[1], re = Te + " " + Y;
        J.value ? i.value = await FormatDate(re, J.value, o) : i.value = new Date(re);
      }
      c.value = !1, setTimeout(() => {
        a("dictChange", i.value), a("picker-group-confirm", D);
      }, 0);
    }, $e = () => {
      c.value = !1, a("picker-group-cancel");
    }, Oe = async () => {
      i.value = K.value, l.value = M.value, c.value = !1, u.value = ne(), f.value = [], await nextTick(), setTimeout(() => {
        a("dictChange", i.value), a("forever", K.value);
      }, 0);
    }, ue = async () => {
      i.value = "", await nextTick(), a("dictChange", "");
    }, ve = computed(() => {
      const D = t.arrowDirection || t["arrow-direction"];
      return D ? `arrow-${D}` : "arrow";
    }), ye = computed(() => {
      const D = {};
      return Object.entries(n).forEach(([o, d]) => {
        if (o.startsWith("time-picker-")) {
          const b = o.replace("time-picker-", "");
          D[b] = {
            originalName: o,
            slotContent: d
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), D;
    }), ge = computed(() => {
      const D = {};
      return Object.entries(n).forEach(([o, d]) => {
        if (o.startsWith("picker-group-")) {
          const b = o.replace("picker-group-", "");
          D[b] = {
            originalName: o,
            slotContent: d
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), D;
    }), ie = computed(() => {
      const D = {};
      return Object.entries(n).forEach(([o, d]) => {
        if (o.startsWith("date-picker-")) {
          const b = o.replace("date-picker-", "");
          D[b] = {
            originalName: o,
            slotContent: d
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), D;
    }), ce = computed(() => {
      const D = {};
      return Object.entries(n).forEach(([o, d]) => {
        if (o.startsWith("popup-")) {
          const b = o.replace("popup-", "");
          D[b] = {
            originalName: o,
            slotContent: d
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), D;
    }), he = computed(() => {
      const D = {};
      return Object.entries(t).forEach(([o, d]) => {
        const b = ToKebabCase(o);
        if (b.startsWith("time-picker-") || b.startsWith("on-time-picker-")) {
          const T = ToCamelCase(b.replace("time-picker-", ""));
          D[T] = d;
        }
      }), D;
    }), pe = computed(() => {
      const D = {};
      return Object.entries(t).forEach(([o, d]) => {
        const b = ToKebabCase(o);
        if (b.startsWith("picker-group-") || b.startsWith("on-picker-group-")) {
          const T = ToCamelCase(b.replace("picker-group-", ""));
          D[T] = d;
        }
      }), D;
    }), Se = computed(() => {
      const D = {};
      return Object.entries(t).forEach(([o, d]) => {
        const b = ToKebabCase(o);
        if (b.startsWith("date-picker-") || b.startsWith("on-date-picker-")) {
          const T = ToCamelCase(b.replace("date-picker-", ""));
          D[T] = d;
        }
      }), D;
    }), ke = computed(() => {
      const D = {};
      return Object.entries(t).forEach(([o, d]) => {
        const b = ToKebabCase(o);
        if (b.startsWith("popup-") || b.startsWith("on-popup-")) {
          const T = ToCamelCase(b.replace("popup-", ""));
          D[T] = d;
        }
      }), D;
    }), Ae = computed(() => {
      const D = {};
      return Object.entries(t).forEach(([o, d]) => {
        const b = ToKebabCase(o);
        if (!b.startsWith("date-picker-") && !b.startsWith("on-date-picker-") && !b.startsWith("popup-") && !b.startsWith("on-popup-") && !b.startsWith("time-picker-") && !b.startsWith("on-time-picker-") && !b.startsWith("picker-group-") && !b.startsWith("on-picker-group-")) {
          const T = ToCamelCase(b);
          let X = !1;
          U.value || (b === "class" ? X = !0 : b === "field-class" && (D.class = d, X = !0)), !X && !x.value && (b === "style" ? X = !0 : b === "field-style" && (D.style = d, X = !0)), X || (D[T] = d);
        }
      }), D;
    }), Pe = ref(null), xe = () => Pe.value, Ee = ref(null), Ne = () => Ee.value, Re = ref(null), oe = () => Re.value, F = ref(null), g = () => F.value, B = ref(null);
    return r({ getVanFieldRef: xe, getVanPopupRef: Ne, getVanDatePickerRef: oe, getVanTimePickerRef: g, getVanPickerGroupRef: () => B.value }), (D, o) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-datetime-picker-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", D.$attrs.class]),
      style: normalizeStyle(D.$attrs.style),
      id: D.$attrs.id
    }, [
      createVNode(unref(Field$1), mergeProps({
        ref_key: "VanFieldRef",
        ref: Pe
      }, Ae.value, {
        readonly: "",
        disabled: e.disabled,
        required: e.required,
        "is-link": Ve.value && unref(G),
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => l.value = d),
        onClick: Fe
      }), createSlots({ _: 2 }, [
        renderList(D.$slots, (d, b, T) => ({
          name: b,
          fn: withCtx((X) => [
            !b.startsWith("popup-") && !b.startsWith("picker-group-") && !b.startsWith("date-picker-") && !b.startsWith("time-picker-") ? renderSlot(D.$slots, b, mergeProps({ key: T }, X), void 0, !0) : createCommentVNode("", !0)
          ])
        })),
        Ve.value ? {
          name: "right-icon",
          fn: withCtx(() => [
            i.value && unref(Q) ? (openBlock(), createBlock(unref(Icon), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: withModifiers(ue, ["stop"])
            })) : withDirectives((openBlock(), createBlock(unref(Icon), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: ve.value,
              name: ve.value
            }, null, 8, ["name"])), [
              [vShow, !unref(G)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["disabled", "required", "is-link", "modelValue"]),
      createVNode(unref(Popup), mergeProps({
        ref_key: "VanPopupRef",
        ref: Ee,
        show: c.value,
        "onUpdate:show": o[5] || (o[5] = (d) => c.value = d)
      }, ke.value, {
        round: unref(v),
        position: unref(P)
      }), createSlots({
        default: withCtx(() => [
          createVNode(unref(PickerGroup), mergeProps({
            "active-tab": y.value,
            "onUpdate:activeTab": o[4] || (o[4] = (d) => y.value = d),
            ref_key: "VanPickerGroupRef",
            ref: B,
            tabs: e.pickerGroupTabs,
            title: unref(H) || D.$attrs.title
          }, pe.value, {
            cancelButtonText: unref(te) || D.$attrs.cancelButtonText || D.$attrs["cancel-button-text"] || "取消",
            onCancel: $e,
            onConfirm: Ce
          }), createSlots({
            confirm: withCtx(() => [
              unref(E) ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: "forever-select",
                onClick: withModifiers(Oe, ["stop"])
              }, [
                createElementVNode("span", null, toDisplayString(unref(M)), 1)
              ])) : createCommentVNode("", !0),
              y.value === 0 ? (openBlock(), createElementBlock("div", {
                key: 1,
                class: "confirm-text",
                onClick: o[1] || (o[1] = withModifiers((d) => y.value = 1, ["stop"]))
              }, [
                createElementVNode("span", null, toDisplayString(unref(z) || D.$attrs.nextStepText || D.$attrs["next-step-text"] || "下一步"), 1)
              ])) : createCommentVNode("", !0),
              y.value !== 0 ? (openBlock(), createElementBlock("div", _hoisted_2$5, [
                createElementVNode("span", null, toDisplayString(unref(j) || D.$attrs.confirmButtonText || D.$attrs["confirm-button-text"] || "确定"), 1)
              ])) : createCommentVNode("", !0)
            ]),
            default: withCtx(() => [
              createVNode(_sfc_main$k, mergeProps({
                ref_key: "VanDatePickerRef",
                ref: Re,
                "min-date": unref(N),
                "max-date": unref(k)
              }, Se.value, {
                modelValue: u.value,
                "onUpdate:modelValue": o[2] || (o[2] = (d) => u.value = d),
                columnsType: unref(w)
              }), createSlots({ _: 2 }, [
                renderList(ie.value, (d, b, T) => ({
                  name: b,
                  fn: withCtx((X) => [
                    renderSlot(D.$slots, d.originalName, mergeProps({ key: T }, X), void 0, !0)
                  ])
                }))
              ]), 1040, ["min-date", "max-date", "modelValue", "columnsType"]),
              createVNode(unref(TimePicker), mergeProps({
                ref_key: "VanTimePickerRef",
                ref: F
              }, he.value, {
                modelValue: f.value,
                "onUpdate:modelValue": o[3] || (o[3] = (d) => f.value = d),
                columnsType: unref(I)
              }), createSlots({ _: 2 }, [
                renderList(ye.value, (d, b, T) => ({
                  name: b,
                  fn: withCtx((X) => [
                    renderSlot(D.$slots, d.originalName, mergeProps({ key: T }, X), void 0, !0)
                  ])
                }))
              ]), 1040, ["modelValue", "columnsType"])
            ]),
            _: 2
          }, [
            renderList(ge.value, (d, b, T) => ({
              name: b,
              fn: withCtx((X) => [
                renderSlot(D.$slots, d.originalName, mergeProps({ key: T }, X), void 0, !0)
              ])
            }))
          ]), 1040, ["active-tab", "tabs", "title", "cancelButtonText"])
        ]),
        _: 2
      }, [
        renderList(ce.value, (d, b, T) => ({
          name: b,
          fn: withCtx((X) => [
            renderSlot(D.$slots, d.originalName, mergeProps({ key: T }, X), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ], 14, _hoisted_1$8));
  }
}), dictComponent$6 = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["__scopeId", "data-v-f46e348e"]]), _hoisted_1$7 = ["id"], _hoisted_2$4 = {
  key: 2,
  class: "confirm-text"
}, _sfc_main$g = /* @__PURE__ */ Object.assign({
  name: "DictDateRange",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    // 无数据时 打开 最开始显示的日期
    defaultDate: {
      type: [Date, Number, String],
      default: () => /* @__PURE__ */ new Date()
    },
    minDate: {
      type: [Date, Number, String],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = (/* @__PURE__ */ new Date()).getDate();
        return new Date(e - 10, r, s);
      }
    },
    maxDate: {
      type: [Date, Number, String],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = (/* @__PURE__ */ new Date()).getDate();
        return new Date(e + 10, r, s);
      }
    },
    // field是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // field是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    sameInput: {
      type: Boolean,
      default: !0
    },
    valueFormat: {
      type: String,
      default: ""
    },
    dateSpacer: {
      type: String,
      default: " 至 "
    },
    pickerGroupTitle: {
      type: String,
      default: ""
    },
    startDateSpacer: {
      type: String,
      default: "-"
    },
    endDateSpacer: {
      type: String,
      default: "-"
    },
    pickerGroupTabs: {
      type: Array,
      default: () => ["开始日期", "结束日期"]
    },
    pickerGroupNextStepText: {
      type: String,
      default: ""
    },
    popupRound: {
      type: Boolean,
      default: !0
    },
    popupPosition: {
      type: String,
      default: "bottom",
      validator(e) {
        return ["top", "bottom", "left", "right", "center"].includes(e);
      }
    },
    // 展示右边箭头
    showArrow: {
      type: Boolean,
      default: !0
    },
    // 是否展示清理
    clearable: {
      type: Boolean,
      default: !1
    },
    startDatePickerColumnsType: {
      type: Array,
      default: ["year", "month", "day"],
      validate(e) {
        let r = ["year", "month", "day"];
        return e.some((s) => !r.includes(s));
      }
    },
    endDatePickerColumnsType: {
      type: Array,
      default: ["year", "month", "day"],
      validate(e) {
        let r = ["year", "month", "day"];
        return e.some((s) => !r.includes(s));
      }
    },
    pickerGroupConfirmButtonText: {
      type: String,
      default: ""
    },
    pickerGroupCancelButtonText: {
      type: String,
      default: ""
    },
    foreverLabel: {
      type: String,
      default: "永久"
    },
    foreverValue: {
      default: "forever"
    },
    //是否展示永久按钮
    showForever: {
      type: Boolean,
      default: !1
    },
    //日期过滤格式
    startDateFormat: {
      type: String
    },
    //日期过滤格式
    endDateFormat: {
      type: String
    },
    formatSpacer: {
      type: String,
      default: ","
    },
    format: {
      type: [String, Array]
    },
    //默认值
    defaultVal: {
      type: [String, Number],
      default: null
    },
    // 默认值是否开启 校验 不可编辑时才显示
    openDefaultValJudge: {
      type: Boolean,
      default: !0
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "forever", "picker-group-cancel", "dictChange", "picker-group-confirm"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = s, l = ref(""), c = ref(!1), i = ref(""), u = ref([]), f = ref([]), y = ref(0), O = e, { openDefaultValJudge: _, defaultDate: p, minDate: N, maxDate: k, inheritStyle: L, inheritClass: x, sameInput: U, valueFormat: le, dateSpacer: J, pickerGroupConfirmButtonText: j, pickerGroupCancelButtonText: te, pickerGroupNextStepText: z, pickerGroupTitle: H, startDateSpacer: S, endDateSpacer: m, popupRound: v, popupPosition: P, showArrow: G, clearable: Q, endDatePickerColumnsType: I, startDatePickerColumnsType: w, foreverLabel: M, foreverValue: K, showForever: E, startDateFormat: ae, endDateFormat: Z, formatSpacer: R, format: C, defaultVal: V, modelValue: $ } = toRefs(O), A = inject(FORM_KEY, null), q = (o) => {
      if (isDef(O[o]))
        return O[o];
      if (A && isDef(A.props[o]))
        return A.props[o];
    }, ne = async (o) => {
      const d = Ve.value && _.value ? "" : V.value;
      if (!o || o.length < 2)
        return f.value = [], d;
      const b = o[1];
      if (b === K.value)
        return f.value = [], M.value;
      const { dateFormatVal: T } = await _e(), X = U.value ? b : await FormatDate(b, T, d), se = [];
      I.value.forEach((Te, Y) => {
        if (Te === "year") {
          const re = T.indexOf("yyyy");
          se.push(X.substr(re, 4));
        }
        if (Te === "month") {
          const re = T.indexOf("MM");
          se.push(X.substr(re, 2));
        }
        if (Te === "day") {
          const re = T.indexOf("dd");
          se.push(X.substr(re, 2));
        }
      }), f.value = se;
      let be = X;
      if (U.value) {
        const { dateFormatVal: Te, resultDate: Y } = await _e(se);
        be = await FormatDate(Y, Te, d);
      }
      return be;
    }, de = () => {
      const o = new Date(N.value).getTime(), d = new Date(k.value).getTime(), b = new Date(p.value).getTime();
      let T = p.value;
      b < o ? T = o : b > d && (T = d);
      const X = FormatDate(T, "yyyyMMdd"), se = [];
      return w.value.forEach((be, Te) => {
        be === "year" && se.push(X.substr(0, 4)), be === "month" && se.push(X.substr(4, 2)), be === "day" && se.push(X.substr(6, 2));
      }), se;
    }, ee = async (o) => {
      const d = Ve.value && _.value ? "" : V.value;
      if (!o || o.length < 2)
        return u.value = de(), d;
      const b = o[0];
      if (b === K.value)
        return u.value = de(), K.value;
      const { dateFormatVal: T } = await De(), X = U.value ? b : await FormatDate(b, T, d), se = [];
      w.value.forEach((Te, Y) => {
        if (Te === "year") {
          const re = T.indexOf("yyyy");
          se.push(X.substr(re, 4));
        }
        if (Te === "month") {
          const re = T.indexOf("MM");
          se.push(X.substr(re, 2));
        }
        if (Te === "day") {
          const re = T.indexOf("dd");
          se.push(X.substr(re, 2));
        }
      }), u.value = se;
      let be = X;
      if (U.value) {
        const { dateFormatVal: Te, resultDate: Y } = await De(se);
        be = await FormatDate(Y, Te, d);
      }
      return be;
    }, De = (o) => {
      const d = (/* @__PURE__ */ new Date()).getFullYear().toString(), b = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), T = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), X = {
        year: d,
        month: b,
        day: T
      };
      let se = [];
      const be = {
        year: "yyyy",
        month: "MM",
        day: "dd"
      };
      w.value.forEach((re, me) => {
        X[re] = o && o[me] || X[re], se.push(be[re]);
      });
      let Te = "";
      C.value ? Te = (Array.isArray(C.value) ? C.value : C.value.split(R.value))[0] : Te = ae.value || se.join(S.value);
      const Y = `${X.year}/${X.month}/${X.day}`;
      return { dateFormatVal: Te, resultDate: Y };
    }, _e = (o) => {
      const d = (/* @__PURE__ */ new Date()).getFullYear().toString(), b = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), T = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), X = {
        year: d,
        month: b,
        day: T
      };
      let se = [];
      const be = {
        year: "yyyy",
        month: "MM",
        day: "dd"
      };
      I.value.forEach((re, me) => {
        X[re] = o && o[me] || X[re], se.push(be[re]);
      });
      let Te = "";
      C.value ? Te = (Array.isArray(C.value) ? C.value : C.value.split(R.value))[1] : Te = Z.value || se.join(m.value);
      const Y = `${X.year}/${X.month}/${X.day}`;
      return { dateFormatVal: Te, resultDate: Y };
    }, Ve = computed(() => {
      const o = !!q("disabled"), d = !!q("readonly");
      return !(o || d);
    });
    watch(() => $, async (o) => {
      i.value = o.value;
      const d = await ee(o.value), b = await ne(o.value), T = Ve.value && _.value ? "" : V.value;
      d === T || b === T || d === M.value || b === M.value ? l.value = d ?? b : l.value = d + J.value + b;
    }, {
      immediate: !0,
      deep: !0
    }), watch(i, (o, d) => {
      o !== d && a("update:modelValue", o);
    });
    const Fe = ref(/* @__PURE__ */ new Date());
    watch(u, async (o, d) => {
      if (o.length === 0)
        return;
      const { resultDate: b } = await De(o);
      Fe.value = new Date(b);
    }), watch(c, async (o) => {
      await nextTick(), o || (y.value = 0, oe.value && oe.value.confirm(), g.value && g.value.confirm());
      const d = Ve.value && _.value ? "" : V.value, b = await ee(i.value), T = await ne(i.value);
      b === d || T === d ? l.value = b ?? T : l.value = b + J.value + T;
    }), watch(y, (o, d) => {
      d === 0 && oe.value.confirm(), d === 1 && g.value.confirm();
    });
    const Ce = () => {
      Ve.value && (c.value = !0);
    }, $e = async (o) => {
      const d = Ve.value && _.value ? "" : V.value, { dateFormatVal: b, resultDate: T } = await De(o[0].selectedValues), { dateFormatVal: X, resultDate: se } = await _e(o[1].selectedValues), be = await FormatDate(T, b, d), Te = await FormatDate(se, X, d);
      if (U.value)
        i.value = [be, Te];
      else if (!le.value)
        i.value = [new Date(T), new Date(se)];
      else {
        const Y = await FormatDate(T, le.value, d), re = await FormatDate(se, le.value, d);
        i.value = [Y, re];
      }
      c.value = !1, setTimeout(() => {
        a("dictChange", i.value), a("picker-group-confirm", o);
      }, 0);
    }, Oe = () => {
      c.value = !1, a("picker-group-cancel");
    }, ue = async () => {
      const o = Ve.value && _.value ? "" : V.value, { resultDate: d, dateFormatVal: b } = await De(u.value);
      if (U.value) {
        const T = await FormatDate(d, b, o);
        i.value = [T, K.value];
      } else if (!le.value)
        i.value = [new Date(d), K.value];
      else {
        const T = await FormatDate(d, le.value, o);
        i.value = [T, K.value];
      }
      f.value = u.value, c.value = !1, await nextTick(), setTimeout(() => {
        a("dictChange", i.value), a("forever", i.value);
      }, 0);
    }, ve = async () => {
      i.value = "", await nextTick(), a("dictChange", "");
    }, ye = computed(() => {
      const o = t.arrowDirection || t["arrow-direction"];
      return o ? `arrow-${o}` : "arrow";
    }), ge = computed(() => {
      const o = {};
      return Object.entries(n).forEach(([d, b]) => {
        if (d.startsWith("end-date-picker-")) {
          const T = d.replace("end-date-picker-", "");
          o[T] = {
            originalName: d,
            slotContent: b
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), o;
    }), ie = computed(() => {
      const o = {};
      return Object.entries(n).forEach(([d, b]) => {
        if (d.startsWith("picker-group-")) {
          const T = d.replace("picker-group-", "");
          o[T] = {
            originalName: d,
            slotContent: b
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), o;
    }), ce = computed(() => {
      const o = {};
      return Object.entries(n).forEach(([d, b]) => {
        if (d.startsWith("start-date-picker-")) {
          const T = d.replace("start-date-picker-", "");
          o[T] = {
            originalName: d,
            slotContent: b
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), o;
    }), he = computed(() => {
      const o = {};
      return Object.entries(n).forEach(([d, b]) => {
        if (d.startsWith("popup-")) {
          const T = d.replace("popup-", "");
          o[T] = {
            originalName: d,
            slotContent: b
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), o;
    }), pe = computed(() => {
      const o = {};
      return Object.entries(t).forEach(([d, b]) => {
        const T = ToKebabCase(d);
        if (T.startsWith("end-date-picker-") || T.startsWith("on-end-date-picker-")) {
          const X = ToCamelCase(T.replace("end-date-picker-", ""));
          o[X] = b;
        }
      }), o;
    }), Se = computed(() => {
      const o = {};
      return Object.entries(t).forEach(([d, b]) => {
        const T = ToKebabCase(d);
        if (T.startsWith("picker-group-") || T.startsWith("on-picker-group-")) {
          const X = ToCamelCase(T.replace("picker-group-", ""));
          o[X] = b;
        }
      }), o;
    }), ke = computed(() => {
      const o = {};
      return Object.entries(t).forEach(([d, b]) => {
        const T = ToKebabCase(d);
        if (T.startsWith("start-date-picker-") || T.startsWith("on-start-date-picker-")) {
          const X = ToCamelCase(T.replace("start-date-picker-", ""));
          o[X] = b;
        }
      }), o;
    }), Ae = computed(() => {
      const o = {};
      return Object.entries(t).forEach(([d, b]) => {
        const T = ToKebabCase(d);
        if (T.startsWith("popup-") || T.startsWith("on-popup-")) {
          const X = ToCamelCase(T.replace("popup-", ""));
          o[X] = b;
        }
      }), o;
    }), Pe = computed(() => {
      const o = {};
      return Object.entries(t).forEach(([d, b]) => {
        const T = ToKebabCase(d);
        if (!T.startsWith("start-date-picker-") && !T.startsWith("on-start-date-picker-") && !T.startsWith("popup-") && !T.startsWith("on-popup-") && !T.startsWith("end-date-picker-") && !T.startsWith("on-end-date-picker-") && !T.startsWith("picker-group-") && !T.startsWith("on-picker-group-")) {
          const X = ToCamelCase(T);
          let se = !1;
          x.value || (T === "class" ? se = !0 : T === "field-class" && (o.class = b, se = !0)), !se && !L.value && (T === "style" ? se = !0 : T === "field-style" && (o.style = b, se = !0)), se || (o[X] = b);
        }
      }), o;
    }), xe = ref(null), Ee = () => xe.value, Ne = ref(null), Re = () => Ne.value, oe = ref(null), F = () => oe.value, g = ref(null), B = () => g.value, W = ref(null);
    return r({ getVanFieldRef: Ee, getVanPopupRef: Re, getVanStartDatePickerRef: F, getVanEndDatePickerRef: B, getVanPickerGroupRef: () => W.value }), (o, d) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-date-range-picker-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", o.$attrs.class]),
      style: normalizeStyle(o.$attrs.style),
      id: o.$attrs.id
    }, [
      createVNode(unref(Field$1), mergeProps({
        ref_key: "VanFieldRef",
        ref: xe
      }, Pe.value, {
        readonly: "",
        disabled: e.disabled,
        required: e.required,
        "is-link": Ve.value && unref(G),
        modelValue: l.value,
        "onUpdate:modelValue": d[0] || (d[0] = (b) => l.value = b),
        onClick: Ce
      }), createSlots({ _: 2 }, [
        renderList(o.$slots, (b, T, X) => ({
          name: T,
          fn: withCtx((se) => [
            !T.startsWith("popup-") && !T.startsWith("picker-group-") && !T.includes("date-picker-") && !T.includes("time-picker-") ? renderSlot(o.$slots, T, mergeProps({ key: X }, se), void 0, !0) : createCommentVNode("", !0)
          ])
        })),
        Ve.value ? {
          name: "right-icon",
          fn: withCtx(() => [
            i.value && i.value.length !== 0 && unref(Q) ? (openBlock(), createBlock(unref(Icon), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: withModifiers(ve, ["stop"])
            })) : withDirectives((openBlock(), createBlock(unref(Icon), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: ye.value,
              name: ye.value
            }, null, 8, ["name"])), [
              [vShow, !unref(G)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["disabled", "required", "is-link", "modelValue"]),
      createVNode(unref(Popup), mergeProps({
        ref_key: "VanPopupRef",
        ref: Ne,
        show: c.value,
        "onUpdate:show": d[5] || (d[5] = (b) => c.value = b)
      }, Ae.value, {
        round: unref(v),
        position: unref(P)
      }), createSlots({
        default: withCtx(() => [
          createVNode(unref(PickerGroup), mergeProps({
            "active-tab": y.value,
            "onUpdate:activeTab": d[4] || (d[4] = (b) => y.value = b),
            ref_key: "VanPickerGroupRef",
            ref: W,
            tabs: e.pickerGroupTabs,
            title: unref(H) || o.$attrs.title
          }, Se.value, {
            cancelButtonText: unref(te) || o.$attrs.cancelButtonText || o.$attrs["cancel-button-text"] || "取消",
            onCancel: Oe,
            onConfirm: $e
          }), createSlots({
            confirm: withCtx(() => [
              unref(E) && y.value === 1 ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: "forever-select",
                onClick: withModifiers(ue, ["stop"])
              }, [
                createElementVNode("span", null, toDisplayString(unref(M)), 1)
              ])) : createCommentVNode("", !0),
              y.value === 0 ? (openBlock(), createElementBlock("div", {
                key: 1,
                class: "confirm-text",
                onClick: d[1] || (d[1] = withModifiers((b) => y.value = 1, ["stop"]))
              }, [
                createElementVNode("span", null, toDisplayString(unref(z) || o.$attrs.nextStepText || o.$attrs["next-step-text"] || "下一步"), 1)
              ])) : createCommentVNode("", !0),
              y.value !== 0 ? (openBlock(), createElementBlock("div", _hoisted_2$4, [
                createElementVNode("span", null, toDisplayString(unref(j) || o.$attrs.confirmButtonText || o.$attrs["confirm-button-text"] || "确定"), 1)
              ])) : createCommentVNode("", !0)
            ]),
            default: withCtx(() => [
              createVNode(_sfc_main$k, mergeProps({
                ref_key: "VanStartDatePickerRef",
                ref: oe,
                "min-date": unref(N),
                "max-date": unref(k)
              }, ke.value, {
                modelValue: u.value,
                "onUpdate:modelValue": d[2] || (d[2] = (b) => u.value = b),
                columnsType: unref(w)
              }), createSlots({ _: 2 }, [
                renderList(ce.value, (b, T, X) => ({
                  name: T,
                  fn: withCtx((se) => [
                    renderSlot(o.$slots, b.originalName, mergeProps({ key: X }, se), void 0, !0)
                  ])
                }))
              ]), 1040, ["min-date", "max-date", "modelValue", "columnsType"]),
              createVNode(_sfc_main$k, mergeProps({
                ref_key: "VanEndDatePickerRef",
                ref: g,
                "min-date": Fe.value,
                "max-date": unref(k)
              }, pe.value, {
                modelValue: f.value,
                "onUpdate:modelValue": d[3] || (d[3] = (b) => f.value = b),
                columnsType: unref(I)
              }), createSlots({ _: 2 }, [
                renderList(ge.value, (b, T, X) => ({
                  name: T,
                  fn: withCtx((se) => [
                    renderSlot(o.$slots, b.originalName, mergeProps({ key: X }, se), void 0, !0)
                  ])
                }))
              ]), 1040, ["min-date", "max-date", "modelValue", "columnsType"])
            ]),
            _: 2
          }, [
            renderList(ie.value, (b, T, X) => ({
              name: T,
              fn: withCtx((se) => [
                renderSlot(o.$slots, b.originalName, mergeProps({ key: X }, se), void 0, !0)
              ])
            }))
          ]), 1040, ["active-tab", "tabs", "title", "cancelButtonText"])
        ]),
        _: 2
      }, [
        renderList(he.value, (b, T, X) => ({
          name: T,
          fn: withCtx((se) => [
            renderSlot(o.$slots, b.originalName, mergeProps({ key: X }, se), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ], 14, _hoisted_1$7));
  }
}), dictComponent$5 = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["__scopeId", "data-v-b0420620"]]), _hoisted_1$6 = ["id"], _hoisted_2$3 = {
  key: 2,
  class: "confirm-text"
}, _sfc_main$f = /* @__PURE__ */ Object.assign({
  name: "DictTimeRange",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    // field是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // field是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    sameInput: {
      type: Boolean,
      default: !0
    },
    valueFormat: {
      type: String,
      default: ""
    },
    timeSpacer: {
      type: String,
      default: " 至 "
    },
    pickerGroupTitle: {
      type: String,
      default: ""
    },
    startTimeSpacer: {
      type: String,
      default: ":"
    },
    endTimeSpacer: {
      type: String,
      default: ":"
    },
    pickerGroupTabs: {
      type: Array,
      default: () => ["开始时间", "结束时间"]
    },
    pickerGroupNextStepText: {
      type: String,
      default: ""
    },
    popupRound: {
      type: Boolean,
      default: !0
    },
    popupPosition: {
      type: String,
      default: "bottom",
      validator(e) {
        return ["top", "bottom", "left", "right", "center"].includes(e);
      }
    },
    // 展示右边箭头
    showArrow: {
      type: Boolean,
      default: !0
    },
    // 是否展示清理
    clearable: {
      type: Boolean,
      default: !1
    },
    startTimePickerColumnsType: {
      type: Array,
      default: ["hour", "minute"],
      validate(e) {
        let r = ["hour", "minute", "second"];
        return e.some((s) => !r.includes(s));
      }
    },
    endTimePickerColumnsType: {
      type: Array,
      default: ["hour", "minute"],
      validate(e) {
        let r = ["hour", "minute", "second"];
        return e.some((s) => !r.includes(s));
      }
    },
    pickerGroupConfirmButtonText: {
      type: String,
      default: ""
    },
    pickerGroupCancelButtonText: {
      type: String,
      default: ""
    },
    foreverLabel: {
      type: String,
      default: "永久"
    },
    foreverValue: {
      default: "forever"
    },
    //是否展示永久按钮
    showForever: {
      type: Boolean,
      default: !1
    },
    //日期过滤格式
    startTimeFormat: {
      type: String
    },
    //日期过滤格式
    endTimeFormat: {
      type: String
    },
    formatSpacer: {
      type: String,
      default: ","
    },
    format: {
      type: [String, Array]
    },
    //默认值
    defaultVal: {
      type: [String, Number],
      default: null
    },
    // 默认值是否开启 校验 不可编辑时才显示
    openDefaultValJudge: {
      type: Boolean,
      default: !0
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "forever", "picker-group-cancel", "dictChange", "picker-group-confirm"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = s, l = ref(""), c = ref(!1), i = ref(""), u = ref([]), f = ref([]), y = ref(0), O = e, { openDefaultValJudge: _, inheritStyle: p, inheritClass: N, sameInput: k, valueFormat: L, timeSpacer: x, pickerGroupConfirmButtonText: U, pickerGroupCancelButtonText: le, pickerGroupNextStepText: J, pickerGroupTitle: j, startTimeSpacer: te, endTimeSpacer: z, popupRound: H, popupPosition: S, showArrow: m, clearable: v, endTimePickerColumnsType: P, startTimePickerColumnsType: G, foreverLabel: Q, foreverValue: I, showForever: w, startTimeFormat: M, endTimeFormat: K, formatSpacer: E, format: ae, defaultVal: Z, modelValue: R } = toRefs(O), C = inject(FORM_KEY, null), V = (g) => {
      if (isDef(O[g]))
        return O[g];
      if (C && isDef(C.props[g]))
        return C.props[g];
    }, $ = async (g) => {
      const B = de.value && _.value ? "" : Z.value;
      if (!g || g.length < 2)
        return f.value = [], B;
      const W = g[1];
      if (W === I.value)
        return f.value = [], Q.value;
      const { dateFormatVal: D } = await ne(), o = k.value ? W : await FormatDate(W, D, B), d = [];
      P.value.forEach((T, X) => {
        if (T === "hour") {
          const se = D.indexOf("hh");
          d.push(o.substr(se, 2));
        }
        if (T === "minute") {
          const se = D.indexOf("mm");
          d.push(o.substr(se, 2));
        }
        if (T === "second") {
          const se = D.indexOf("ss");
          d.push(o.substr(se, 2));
        }
      }), f.value = d;
      let b = o;
      if (k.value) {
        const { dateFormatVal: T, resultDate: X } = await ne(d);
        b = await FormatDate(X, T, B);
      }
      return b;
    }, A = async (g) => {
      const B = de.value && _.value ? "" : Z.value;
      if (!g || g.length < 2)
        return u.value = [], B;
      const W = g[0];
      if (W === I.value)
        return u.value = [], I.value;
      const { dateFormatVal: D } = await q(), o = k.value ? W : await FormatDate(W, D, B), d = [];
      G.value.forEach((T, X) => {
        if (T === "hour") {
          const se = D.indexOf("hh");
          d.push(o.substr(se, 2));
        }
        if (T === "minute") {
          const se = D.indexOf("mm");
          d.push(o.substr(se, 2));
        }
        if (T === "second") {
          const se = D.indexOf("ss");
          d.push(o.substr(se, 2));
        }
      }), u.value = d;
      let b = o;
      if (k.value) {
        const { dateFormatVal: T, resultDate: X } = await q(d);
        b = await FormatDate(X, T, B);
      }
      return b;
    }, q = (g) => {
      const B = (/* @__PURE__ */ new Date()).getFullYear().toString(), W = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), D = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), o = {
        year: B,
        month: W,
        day: D,
        hour: "00",
        minute: "00",
        second: "00"
      };
      let d = [];
      const b = {
        hour: "hh",
        minute: "mm",
        second: "ss"
      };
      G.value.forEach((se, be) => {
        o[se] = g && g[be] || o[se], d.push(b[se]);
      });
      let T = "";
      ae.value ? T = (Array.isArray(ae.value) ? ae.value : ae.value.split(E.value))[1] : T = M.value || d.join(te.value);
      const X = `${o.year}/${o.month}/${o.day} ${o.hour}:${o.minute}:${o.second}`;
      return { dateFormatVal: T, resultDate: X };
    }, ne = (g) => {
      const B = (/* @__PURE__ */ new Date()).getFullYear().toString(), W = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), D = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), o = {
        year: B,
        month: W,
        day: D,
        hour: "00",
        minute: "00",
        second: "00"
      };
      let d = [];
      const b = {
        hour: "hh",
        minute: "mm",
        second: "ss"
      };
      P.value.forEach((se, be) => {
        o[se] = g && g[be] || o[se], d.push(b[se]);
      });
      let T = "";
      ae.value ? T = (Array.isArray(ae.value) ? ae.value : ae.value.split(E.value))[1] : T = K.value || d.join(z.value);
      const X = `${o.year}/${o.month}/${o.day} ${o.hour}:${o.minute}:${o.second}`;
      return { dateFormatVal: T, resultDate: X };
    }, de = computed(() => {
      const g = !!V("disabled"), B = !!V("readonly");
      return !(g || B);
    });
    watch(() => R, async (g) => {
      const B = de.value && _.value ? "" : Z.value;
      i.value = g.value;
      const W = await A(g.value), D = await $(g.value);
      W === B || D === B || W === Q.value || D === Q.value ? l.value = W ?? D : l.value = W + x.value + D;
    }, {
      immediate: !0,
      deep: !0
    }), watch(i, (g, B) => {
      g !== B && a("update:modelValue", g);
    });
    const ee = ref("00:00:00");
    watch(u, async (g, B) => {
      if (g.length === 0)
        return;
      const { resultDate: W } = await q(g), D = FormatDate(W, "hh:mm:ss", "00:00:00");
      ee.value = D;
    }), watch(c, async (g) => {
      await nextTick(), g || (y.value = 0, xe.value && xe.value.confirm(), Ne.value && Ne.value.confirm());
      const B = de.value && _.value ? "" : Z.value, W = await A(i.value), D = await $(i.value);
      W === B || D === B ? l.value = W ?? D : l.value = W + x.value + D;
    }), watch(y, (g, B) => {
      B === 0 && xe.value.confirm(), B === 1 && Ne.value.confirm();
    });
    const De = () => {
      de.value && (c.value = !0);
    }, _e = async (g) => {
      const B = de.value && _.value ? "" : Z.value, { dateFormatVal: W, resultDate: D } = await q(g[0].selectedValues), { dateFormatVal: o, resultDate: d } = await ne(g[1].selectedValues), b = await FormatDate(D, W, B), T = await FormatDate(d, o, B);
      if (k.value)
        i.value = [b, T];
      else if (!L.value)
        i.value = [new Date(D), new Date(d)];
      else {
        const X = await FormatDate(D, L.value, B), se = await FormatDate(d, L.value, B);
        i.value = [X, se];
      }
      c.value = !1, setTimeout(() => {
        a("dictChange", i.value), a("picker-group-confirm", g);
      }, 0);
    }, Ve = () => {
      c.value = !1, a("picker-group-cancel");
    }, Fe = async () => {
      const g = de.value && _.value ? "" : Z.value, { resultDate: B, dateFormatVal: W } = await q(u.value);
      if (k.value) {
        const D = await FormatDate(B, W, g);
        i.value = [D, I.value];
      } else if (!L.value)
        i.value = [new Date(B), I.value];
      else {
        const D = await FormatDate(B, L.value, g);
        i.value = [D, I.value];
      }
      f.value = u.value, c.value = !1, await nextTick(), setTimeout(() => {
        a("dictChange", i.value), a("forever", i.value);
      }, 0);
    }, Ce = async () => {
      i.value = "", await nextTick(), a("dictChange", "");
    }, $e = computed(() => {
      const g = t.arrowDirection || t["arrow-direction"];
      return g ? `arrow-${g}` : "arrow";
    }), Oe = computed(() => {
      const g = {};
      return Object.entries(n).forEach(([B, W]) => {
        if (B.startsWith("end-time-picker-")) {
          const D = B.replace("end-time-picker-", "");
          g[D] = {
            originalName: B,
            slotContent: W
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), g;
    }), ue = computed(() => {
      const g = {};
      return Object.entries(n).forEach(([B, W]) => {
        if (B.startsWith("picker-group-")) {
          const D = B.replace("picker-group-", "");
          g[D] = {
            originalName: B,
            slotContent: W
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), g;
    }), ve = computed(() => {
      const g = {};
      return Object.entries(n).forEach(([B, W]) => {
        if (B.startsWith("start-time-picker-")) {
          const D = B.replace("start-time-picker-", "");
          g[D] = {
            originalName: B,
            slotContent: W
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), g;
    }), ye = computed(() => {
      const g = {};
      return Object.entries(n).forEach(([B, W]) => {
        if (B.startsWith("popup-")) {
          const D = B.replace("popup-", "");
          g[D] = {
            originalName: B,
            slotContent: W
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), g;
    }), ge = computed(() => {
      const g = {};
      return Object.entries(t).forEach(([B, W]) => {
        const D = ToKebabCase(B);
        if (D.startsWith("end-time-picker-") || D.startsWith("on-end-time-picker-")) {
          const o = ToCamelCase(D.replace("end-time-picker-", ""));
          g[o] = W;
        }
      }), g;
    }), ie = computed(() => {
      const g = {};
      return Object.entries(t).forEach(([B, W]) => {
        const D = ToKebabCase(B);
        if (D.startsWith("picker-group-") || D.startsWith("on-picker-group-")) {
          const o = ToCamelCase(D.replace("picker-group-", ""));
          g[o] = W;
        }
      }), g;
    }), ce = computed(() => {
      const g = {};
      return Object.entries(t).forEach(([B, W]) => {
        const D = ToKebabCase(B);
        if (D.startsWith("start-time-picker-") || D.startsWith("on-start-time-picker-")) {
          const o = ToCamelCase(D.replace("start-time-picker-", ""));
          g[o] = W;
        }
      }), g;
    }), he = computed(() => {
      const g = {};
      return Object.entries(t).forEach(([B, W]) => {
        const D = ToKebabCase(B);
        if (D.startsWith("popup-") || D.startsWith("on-popup-")) {
          const o = ToCamelCase(D.replace("popup-", ""));
          g[o] = W;
        }
      }), g;
    }), pe = computed(() => {
      const g = {};
      return Object.entries(t).forEach(([B, W]) => {
        const D = ToKebabCase(B);
        if (!D.startsWith("start-time-picker-") && !D.startsWith("on-start-time-picker-") && !D.startsWith("popup-") && !D.startsWith("on-popup-") && !D.startsWith("end-time-picker-") && !D.startsWith("on-end-time-picker-") && !D.startsWith("picker-group-") && !D.startsWith("on-picker-group-")) {
          const o = ToCamelCase(D);
          let d = !1;
          N.value || (D === "class" ? d = !0 : D === "field-class" && (g.class = W, d = !0)), !d && !p.value && (D === "style" ? d = !0 : D === "field-style" && (g.style = W, d = !0)), d || (g[o] = W);
        }
      }), g;
    }), Se = ref(null), ke = () => Se.value, Ae = ref(null), Pe = () => Ae.value, xe = ref(null), Ee = () => xe.value, Ne = ref(null), Re = () => Ne.value, oe = ref(null);
    return r({ getVanFieldRef: ke, getVanPopupRef: Pe, getVanStartTimePickerRef: Ee, getVanEndTimePickerRef: Re, getVanPickerGroupRef: () => oe.value }), (g, B) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-time-range-picker-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", g.$attrs.class]),
      style: normalizeStyle(g.$attrs.style),
      id: g.$attrs.id
    }, [
      createVNode(unref(Field$1), mergeProps({
        ref_key: "VanFieldRef",
        ref: Se
      }, pe.value, {
        readonly: "",
        disabled: e.disabled,
        required: e.required,
        "is-link": de.value && unref(m),
        modelValue: l.value,
        "onUpdate:modelValue": B[0] || (B[0] = (W) => l.value = W),
        onClick: De
      }), createSlots({ _: 2 }, [
        renderList(g.$slots, (W, D, o) => ({
          name: D,
          fn: withCtx((d) => [
            !D.startsWith("popup-") && !D.startsWith("picker-group-") && !D.includes("date-picker-") && !D.includes("time-picker-") ? renderSlot(g.$slots, D, mergeProps({ key: o }, d), void 0, !0) : createCommentVNode("", !0)
          ])
        })),
        de.value ? {
          name: "right-icon",
          fn: withCtx(() => [
            i.value && i.value.length !== 0 && unref(v) ? (openBlock(), createBlock(unref(Icon), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: withModifiers(Ce, ["stop"])
            })) : withDirectives((openBlock(), createBlock(unref(Icon), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: $e.value,
              name: $e.value
            }, null, 8, ["name"])), [
              [vShow, !unref(m)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["disabled", "required", "is-link", "modelValue"]),
      createVNode(unref(Popup), mergeProps({
        ref_key: "VanPopupRef",
        ref: Ae,
        show: c.value,
        "onUpdate:show": B[5] || (B[5] = (W) => c.value = W)
      }, he.value, {
        round: unref(H),
        position: unref(S)
      }), createSlots({
        default: withCtx(() => [
          createVNode(unref(PickerGroup), mergeProps({
            "active-tab": y.value,
            "onUpdate:activeTab": B[4] || (B[4] = (W) => y.value = W),
            ref_key: "VanPickerGroupRef",
            ref: oe,
            tabs: e.pickerGroupTabs,
            title: unref(j) || g.$attrs.title
          }, ie.value, {
            cancelButtonText: unref(le) || g.$attrs.cancelButtonText || g.$attrs["cancel-button-text"] || "取消",
            onCancel: Ve,
            onConfirm: _e
          }), createSlots({
            confirm: withCtx(() => [
              unref(w) && y.value === 1 ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: "forever-select",
                onClick: withModifiers(Fe, ["stop"])
              }, [
                createElementVNode("span", null, toDisplayString(unref(Q)), 1)
              ])) : createCommentVNode("", !0),
              y.value === 0 ? (openBlock(), createElementBlock("div", {
                key: 1,
                class: "confirm-text",
                onClick: B[1] || (B[1] = withModifiers((W) => y.value = 1, ["stop"]))
              }, [
                createElementVNode("span", null, toDisplayString(unref(J) || g.$attrs.nextStepText || g.$attrs["next-step-text"] || "下一步"), 1)
              ])) : createCommentVNode("", !0),
              y.value !== 0 ? (openBlock(), createElementBlock("div", _hoisted_2$3, [
                createElementVNode("span", null, toDisplayString(unref(U) || g.$attrs.confirmButtonText || g.$attrs["confirm-button-text"] || "确定"), 1)
              ])) : createCommentVNode("", !0)
            ]),
            default: withCtx(() => [
              createVNode(unref(TimePicker), mergeProps({
                ref_key: "VanStartTimePickerRef",
                ref: xe
              }, ce.value, {
                modelValue: u.value,
                "onUpdate:modelValue": B[2] || (B[2] = (W) => u.value = W),
                columnsType: unref(G)
              }), createSlots({ _: 2 }, [
                renderList(ve.value, (W, D, o) => ({
                  name: D,
                  fn: withCtx((d) => [
                    renderSlot(g.$slots, W.originalName, mergeProps({ key: o }, d), void 0, !0)
                  ])
                }))
              ]), 1040, ["modelValue", "columnsType"]),
              createVNode(unref(TimePicker), mergeProps({
                ref_key: "VanEndTimePickerRef",
                ref: Ne,
                "min-time": ee.value
              }, ge.value, {
                modelValue: f.value,
                "onUpdate:modelValue": B[3] || (B[3] = (W) => f.value = W),
                columnsType: unref(P)
              }), createSlots({ _: 2 }, [
                renderList(Oe.value, (W, D, o) => ({
                  name: D,
                  fn: withCtx((d) => [
                    renderSlot(g.$slots, W.originalName, mergeProps({ key: o }, d), void 0, !0)
                  ])
                }))
              ]), 1040, ["min-time", "modelValue", "columnsType"])
            ]),
            _: 2
          }, [
            renderList(ue.value, (W, D, o) => ({
              name: D,
              fn: withCtx((d) => [
                renderSlot(g.$slots, W.originalName, mergeProps({ key: o }, d), void 0, !0)
              ])
            }))
          ]), 1040, ["active-tab", "tabs", "title", "cancelButtonText"])
        ]),
        _: 2
      }, [
        renderList(ye.value, (W, D, o) => ({
          name: D,
          fn: withCtx((d) => [
            renderSlot(g.$slots, W.originalName, mergeProps({ key: o }, d), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ], 14, _hoisted_1$6));
  }
}), dictComponent$4 = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["__scopeId", "data-v-c0136fa3"]]), _sfc_main$e = /* @__PURE__ */ Object.assign({
  name: "DictDatetimeRange",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    // 是否给Placeholder添加label
    isShowLabelPlaceholder: {
      type: Boolean,
      default: !1
    },
    // 最大时间是否跟随 永久配置的时间
    maxDateWithForeverValue: {
      type: Boolean,
      default: !1
    },
    foreverLabel: {
      type: String,
      default: "永久"
    },
    foreverValue: {
      default: "forever"
    },
    //是否展示永久按钮
    showForever: {
      type: Boolean,
      default: !1
    },
    minDate: {
      type: [Date, Number, String],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = (/* @__PURE__ */ new Date()).getDate();
        return new Date(e - 10, r, s);
      }
    },
    maxDate: {
      type: [Date, Number, String],
      default: () => {
        const e = (/* @__PURE__ */ new Date()).getFullYear(), r = (/* @__PURE__ */ new Date()).getMonth(), s = (/* @__PURE__ */ new Date()).getDate();
        return new Date(e + 10, r, s);
      }
    },
    labels: {
      type: [String, Array],
      default: ""
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue"],
  setup(e, { expose: r, emit: s }) {
    const t = s, n = e, { modelValue: a, labels: l, minDate: c, maxDate: i, foreverLabel: u, foreverValue: f, showForever: y, maxDateWithForeverValue: O, isShowLabelPlaceholder: _ } = toRefs(n), p = useAttrs(), N = ref(""), k = ref(""), L = ref(""), x = ref(""), U = computed(() => typeof l.value == "string" ? l.value.split(",")[0] || "开始日期时间" : Array.isArray(l.value) && l.value.length === 2 && l.value[0] || "开始日期时间"), le = computed(() => typeof l.value == "string" ? l.value.split(",")[1] || "结束日期时间" : Array.isArray(l.value) && l.value.length === 2 && l.value[0] || "结束日期时间"), J = ref(/* @__PURE__ */ new Date()), j = ref(/* @__PURE__ */ new Date()), te = ref(/* @__PURE__ */ new Date());
    watch(() => c, ($) => {
      J.value = new Date($.value), te.value = new Date($.value);
    }, {
      immediate: !0,
      deep: !0
    }), watch(() => i, ($) => {
      j.value = new Date($.value);
    }, {
      immediate: !0,
      deep: !0
    });
    const z = computed(() => {
      if (!N.value)
        return "00:00:00";
      const $ = new Date(N.value);
      if (isNaN($.getTime()))
        return "00:00:00";
      const A = FormatDate($, "yyyy-MM-dd"), q = x.value;
      return A === q ? FormatDate($, "hh:mm:ss") : "00:00:00";
    }), H = computed(() => Number(z.value.split(":")[0])), S = computed(() => Number(z.value.split(":")[1])), m = computed(() => Number(z.value.split(":")[2])), v = computed(() => {
      if (!k.value)
        return "23:59:59";
      const $ = new Date(k.value);
      if (isNaN($.getTime()))
        return "23:59:59";
      const A = FormatDate($, "yyyy-MM-dd");
      return L.value === A ? FormatDate($, "hh:mm:ss") : "23:59:59";
    }), P = computed(() => Number(v.value.split(":")[0])), G = computed(() => Number(v.value.split(":")[1])), Q = computed(() => Number(v.value.split(":")[2])), I = async ($) => {
      x.value = FormatDate($.resultDate, "yyyy-MM-dd"), await new Promise((A) => {
        setTimeout(() => {
          A();
        }, 0);
      });
    }, w = async ($) => {
      L.value = FormatDate($.resultDate, "yyyy-MM-dd"), await new Promise((A) => {
        setTimeout(() => {
          A();
        }, 0);
      });
    };
    let M = !0;
    watch(() => N, ($) => {
      if ($.value)
        if (J.value = new Date($.value), k.value) {
          if (a.value[0] !== N.value || a.value[1] !== k.value) {
            const A = k.value === f.value;
            let q = N.value, ne = k.value;
            if (new Date(q) > new Date(ne) && (q = ne), !p.valueFormat && !p["value-format"])
              q = new Date(q), ne = A ? ne : new Date(ne);
            else {
              const de = p.valueFormat || p["value-format"];
              q = FormatDate(q, de), ne = A ? ne : FormatDate(ne, de);
            }
            t("update:modelValue", [q, ne]), M || t("dictChange", [q, ne]), M = !1;
          }
        } else {
          let A = N.value;
          if (!p.valueFormat && !p["value-format"])
            A = new Date(A);
          else {
            const q = p.valueFormat || p["value-format"];
            A = FormatDate(A, q);
          }
          M || t("dictChange", [A, ""]), M = !1;
        }
      else if (J.value = new Date(c.value), k.value) {
        const A = k.value === f.value;
        let q = k.value;
        if (!p.valueFormat && !p["value-format"])
          q = A ? q : new Date(q);
        else {
          const ne = p.valueFormat || p["value-format"];
          q = A ? q : FormatDate(q, ne);
        }
        t("update:modelValue", ["", q]);
      } else
        t("update:modelValue", []), M || t("dictChange", []), M = !1;
    }, {
      immediate: !0,
      deep: !0
    });
    let K = !0;
    watch(() => k, ($) => {
      if ($.value)
        if (y.value && $.value === f.value ? j.value = O.value ? new Date($.value) == "Invalid Date" ? new Date(i.value) : new Date($.value) : new Date(i.value) : j.value = new Date($.value), N.value) {
          if (a.value[0] !== N.value || a.value[1] !== k.value) {
            const A = k.value === f.value;
            let q = N.value, ne = k.value;
            if (!A && new Date(q) > new Date(ne) && (ne = q), !p.valueFormat && !p["value-format"])
              q = new Date(q), ne = A ? ne : new Date(ne);
            else {
              const de = p.valueFormat || p["value-format"];
              q = FormatDate(q, de), ne = A ? ne : FormatDate(ne, de);
            }
            t("update:modelValue", [q, ne]), K || t("dictChange", [q, ne]), K = !1;
          }
        } else {
          const A = k.value === f.value;
          let q = k.value;
          if (!p.valueFormat && !p["value-format"])
            q = A ? q : new Date(q);
          else {
            const ne = p.valueFormat || p["value-format"];
            q = A ? q : FormatDate(q, ne);
          }
          K || t("dictChange", ["", q]), K = !1;
        }
      else {
        if (N.value && new Date(N.value).getTime() > i.value.getTime())
          if (!p.valueFormat && !p["value-format"])
            N.value = new Date(i.value);
          else {
            const A = p.valueFormat || p["value-format"];
            N.value = FormatDate(i.value, A);
          }
        if (j.value = new Date(i.value), N.value) {
          let A = N.value;
          if (!p.valueFormat && !p["value-format"])
            A = new Date(A);
          else {
            const q = p.valueFormat || p["value-format"];
            A = FormatDate(A, q);
          }
          t("update:modelValue", [A, ""]);
        } else
          t("update:modelValue", []), K || t("dictChange", []), K = !1;
      }
      if (new Date(j.value).getTime() < (/* @__PURE__ */ new Date()).getTime()) {
        const A = new Date(j.value).getFullYear(), q = new Date(j.value).getMonth(), ne = new Date(j.value).getDate();
        te.value = new Date(A - 10, q, ne);
      }
    }, {
      immediate: !0,
      deep: !0
    }), watch(() => a, ($) => {
      $.value && $.value.length === 2 ? (N.value = $.value[0], L.value = FormatDate(N.value, "yyyy-MM-dd"), k.value = $.value[1], x.value = FormatDate(k.value, "yyyy-MM-dd")) : (N.value = "", L.value = "", k.value = "", x.value = "");
    }, {
      immediate: !0,
      deep: !0
    });
    const E = computed(() => _.value ? p.placeholder + U.value : p.placeholder), ae = computed(() => _.value ? p.placeholder + le.value : p.placeholder), Z = ref(null), R = ref(null);
    return r({ getVanStartDatetimeRef: () => Z.value, getVanEndDatetimeRef: () => R.value }), ($, A) => (openBlock(), createElementBlock(Fragment, null, [
      createVNode(dictComponent$6, mergeProps({
        ref_key: "VanStartDatetimeRef",
        ref: Z
      }, $.$attrs, {
        placeholder: E.value,
        sameInput: !1,
        label: U.value,
        "min-date": te.value,
        "max-date": j.value,
        "time-picker-max-time": v.value,
        "time-picker-max-hour": P.value,
        "time-picker-max-minute": G.value,
        "time-picker-max-second": Q.value,
        beforeNextStep: w,
        modelValue: N.value,
        "onUpdate:modelValue": A[0] || (A[0] = (q) => N.value = q)
      }), null, 16, ["placeholder", "label", "min-date", "max-date", "time-picker-max-time", "time-picker-max-hour", "time-picker-max-minute", "time-picker-max-second", "modelValue"]),
      createVNode(dictComponent$6, mergeProps({
        ref_key: "VanEndDatetimeRef",
        ref: R
      }, $.$attrs, {
        placeholder: ae.value,
        sameInput: !1,
        foreverLabel: unref(u),
        foreverValue: unref(f),
        showForever: unref(y),
        label: le.value,
        "min-date": J.value,
        "max-date": unref(i),
        "time-picker-min-time": z.value,
        "time-picker-min-hour": H.value,
        "time-picker-min-minute": S.value,
        "time-picker-min-second": m.value,
        beforeNextStep: I,
        modelValue: k.value,
        "onUpdate:modelValue": A[1] || (A[1] = (q) => k.value = q)
      }), null, 16, ["placeholder", "foreverLabel", "foreverValue", "showForever", "label", "min-date", "max-date", "time-picker-min-time", "time-picker-min-hour", "time-picker-min-minute", "time-picker-min-second", "modelValue"])
    ], 64));
  }
}), _sfc_main$d = /* @__PURE__ */ Object.assign({
  name: "DictDatePicker"
}, {
  __name: "index",
  props: {
    type: {
      type: String,
      default: "date",
      validator(e) {
        return [
          "date",
          "datetime",
          "time",
          "dateRange",
          "timeRange",
          "datetimeRange",
          "year",
          "month",
          "day",
          "yearMonth",
          "monthDay",
          "yearRange",
          "monthRange",
          "dayRange",
          "yearMonthRange",
          "monthDayRange"
        ].includes(e);
      }
    }
  },
  setup(e) {
    const r = e, { type: s } = toRefs(r), n = (/* @__PURE__ */ new Date()).getFullYear() - 10 + "-01-01 00:00:00", a = ref(n);
    return (l, c) => unref(s) === "date" ? (openBlock(), createBlock(DictDate, normalizeProps(mergeProps({ key: 0 }, l.$attrs)), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040)) : unref(s) === "time" ? (openBlock(), createBlock(dictComponent$7, normalizeProps(mergeProps({ key: 1 }, l.$attrs)), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040)) : unref(s) === "datetime" ? (openBlock(), createBlock(dictComponent$6, normalizeProps(mergeProps({ key: 2 }, l.$attrs)), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040)) : unref(s) === "dateRange" ? (openBlock(), createBlock(dictComponent$5, normalizeProps(mergeProps({ key: 3 }, l.$attrs)), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040)) : unref(s) === "timeRange" ? (openBlock(), createBlock(dictComponent$4, normalizeProps(mergeProps({ key: 4 }, l.$attrs)), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040)) : unref(s) === "datetimeRange" ? (openBlock(), createBlock(_sfc_main$e, normalizeProps(mergeProps({ key: 5 }, l.$attrs)), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040)) : unref(s) === "year" ? (openBlock(), createBlock(DictDate, mergeProps({ key: 6 }, l.$attrs, {
      "min-date": a.value,
      "date-picker-columns-type": ["year"]
    }), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040, ["min-date"])) : unref(s) === "month" ? (openBlock(), createBlock(DictDate, mergeProps({ key: 7 }, l.$attrs, {
      "min-date": a.value,
      "date-picker-columns-type": ["month"]
    }), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040, ["min-date"])) : unref(s) === "day" ? (openBlock(), createBlock(DictDate, mergeProps({ key: 8 }, l.$attrs, {
      "min-date": a.value,
      "date-picker-columns-type": ["day"]
    }), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040, ["min-date"])) : unref(s) === "yearMonth" ? (openBlock(), createBlock(DictDate, mergeProps({ key: 9 }, l.$attrs, {
      "min-date": a.value,
      "date-picker-columns-type": ["year", "month"]
    }), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040, ["min-date"])) : unref(s) === "monthDay" ? (openBlock(), createBlock(DictDate, mergeProps({ key: 10 }, l.$attrs, {
      "min-date": a.value,
      "date-picker-columns-type": ["month", "day"]
    }), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040, ["min-date"])) : unref(s) === "yearRange" ? (openBlock(), createBlock(dictComponent$5, mergeProps({ key: 11 }, l.$attrs, {
      "min-date": a.value,
      "start-date-picker-columns-type": ["year"],
      "end-date-picker-columns-type": ["year"]
    }), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040, ["min-date"])) : unref(s) === "monthRange" ? (openBlock(), createBlock(dictComponent$5, mergeProps({ key: 12 }, l.$attrs, {
      "min-date": a.value,
      "start-date-picker-columns-type": ["month"],
      "end-date-picker-columns-type": ["month"]
    }), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040, ["min-date"])) : unref(s) === "dayRange" ? (openBlock(), createBlock(dictComponent$5, mergeProps({ key: 13 }, l.$attrs, {
      "min-date": a.value,
      "start-date-picker-columns-type": ["day"],
      "end-date-picker-columns-type": ["day"]
    }), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040, ["min-date"])) : unref(s) === "yearMonthRange" ? (openBlock(), createBlock(dictComponent$5, mergeProps({ key: 14 }, l.$attrs, {
      "min-date": a.value,
      "start-date-picker-columns-type": ["year", "month"],
      "end-date-picker-columns-type": ["year", "month"]
    }), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040, ["min-date"])) : unref(s) === "monthDayRange" ? (openBlock(), createBlock(dictComponent$5, mergeProps({ key: 15 }, l.$attrs, {
      "min-date": a.value,
      "start-date-picker-columns-type": ["month", "day"],
      "end-date-picker-columns-type": ["month", "day"]
    }), createSlots({ _: 2 }, [
      renderList(l.$slots, (i, u, f) => ({
        name: u,
        fn: withCtx((y) => [
          renderSlot(l.$slots, u, mergeProps({ key: f }, y))
        ])
      }))
    ]), 1040, ["min-date"])) : createCommentVNode("", !0);
  }
});
_sfc_main$d.install = function(e, r = "Dict") {
  const s = _sfc_main$d.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$d);
};
const __vite_glob_0_11 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$d
}, Symbol.toStringTag, { value: "Module" }));
dictComponent$5.install = function(e, r = "Dict") {
  const s = dictComponent$5.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent$5);
};
const __vite_glob_0_12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent$5
}, Symbol.toStringTag, { value: "Module" }));
dictComponent$6.install = function(e, r = "Dict") {
  const s = dictComponent$6.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent$6);
};
const __vite_glob_0_13 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent$6
}, Symbol.toStringTag, { value: "Module" }));
_sfc_main$e.install = function(e, r = "Dict") {
  const s = _sfc_main$e.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$e);
};
const __vite_glob_0_14 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$e
}, Symbol.toStringTag, { value: "Module" })), _sfc_main$c = /* @__PURE__ */ Object.assign({
  name: "DictDropdownItem"
}, {
  __name: "index",
  props: {
    data: {
      type: Array
    },
    //是否返回键值
    keyValue: {
      type: Boolean,
      default: !1
    },
    //格式化数据
    format: {
      type: Object,
      default: () => ({})
    },
    dictType: {
      type: [String, Object]
    },
    //请求的码表值
    disabledObj: {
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
  },
  emits: ["dictChange", "change"],
  setup(e, { expose: r, emit: s }) {
    const t = s, n = e, { data: a, format: l, keyValue: c, dictType: i, disabledObj: u, filterDataFun: f, disabledDataFun: y } = toRefs(n);
    let O = ref("");
    const _ = reactive({ list: [] }), p = toRaw(store.state.dictConfig), N = computed(() => store.state.isGettingAllDictTypes), k = computed(() => store.state.isGettingDictTypes), L = computed(() => {
      if (!(a != null && a.value))
        return _.list.map((z) => ({
          text: z[p.format.label],
          value: z[p.format.value],
          disabled: z[p.format.disabled],
          icon: z[p.format.icon] || ""
        }));
      const j = JSON.parse(JSON.stringify(p.format)), te = Object.assign(j, l.value);
      return a.value.map((z) => ({
        text: z[te.label],
        value: z[te.value],
        disabled: z[te.disabled],
        icon: z[te.icon]
      }));
    });
    watch(k, (j) => {
      !j.includes(i.value) && !(a != null && a.value) && x();
    }), watch(N, (j) => {
      !j && !(a != null && a.value) && x();
    }), watch(a, (j) => {
      _.list = JSON.parse(JSON.stringify(j));
      const te = Object.assign(p.format, l.value);
      _.list.length > 0 && _.list[0][te.value] ? _.list = _.list.map((z) => ({
        [p.format.value]: z[te.value],
        [p.format.label]: z[te.label],
        [p.format.icon]: z[te.icon] || ""
      })) : _.list = _.list.map((z) => ({
        [p.format.value]: z,
        [p.format.label]: z
      }));
    }, {
      immediate: !1
      // 首次执行
    });
    const x = async () => {
      if (!i.value || a.value && a.value.length >= 0)
        return;
      let j = [];
      if (typeof i.value == "object") {
        O.value = i.value.type;
        const te = await store.actions.getDictDataObj(O.value);
        j = [].concat(te[O.value]);
        const {
          filters: z,
          filterType: H = p.format.value,
          reverse: S = !1
        } = i.value, m = typeof z == "string" ? z.split(",") : z;
        S ? j = j.filter((v) => !m.includes(v[H])) : j = j.filter((v) => m.includes(v[H]));
      } else {
        O.value = i.value;
        const te = await store.actions.getDictDataObj(O.value);
        j = [].concat(te[O.value]);
      }
      if (f.value && (j = f.value(j)), y.value)
        j = j.map((te) => ({
          ...te,
          [p.format.disabled]: y.value(te)
        }));
      else if (u.value) {
        const {
          disabledValues: te,
          disabledType: z = p.format.value,
          reverse: H = !1
        } = u.value, S = typeof te == "string" ? te.split(",") : te;
        H ? j = j.map((m) => {
          const v = JSON.parse(JSON.stringify(m));
          return v[p.format.disabled] = !S.includes(v[z]) || v[p.format.disabled], v;
        }) : j = j.map((m) => {
          const v = JSON.parse(JSON.stringify(m));
          return v[p.format.disabled] = S.includes(v[z]) || v[p.format.disabled], v;
        });
      }
      _.list = j;
    }, U = (j) => {
      if (!c.value)
        t("dictChange", j);
      else {
        const z = (a != null && a.value ? a.value : _.list).find((H) => H[p.format.value] === j);
        t("dictChange", z);
      }
      t("change", j);
    };
    onMounted(() => {
      a != null && a.value || x();
    });
    const le = ref(null);
    return r({ getVanDropdownItemRef: () => le.value }), (j, te) => (openBlock(), createBlock(unref(DropdownItem$1), mergeProps({
      ref_key: "VanDropdownItemRef",
      ref: le
    }, j.$attrs, {
      onChange: U,
      options: L.value
    }), createSlots({ _: 2 }, [
      renderList(j.$slots, (z, H, S) => ({
        name: H,
        fn: withCtx((m) => [
          renderSlot(j.$slots, H, normalizeProps(guardReactiveProps(m)))
        ])
      }))
    ]), 1040, ["options"]));
  }
});
_sfc_main$c.install = function(e, r = "Dict") {
  const s = _sfc_main$c.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$c);
};
const __vite_glob_0_15 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$c
}, Symbol.toStringTag, { value: "Module" })), _sfc_main$b = /* @__PURE__ */ Object.assign({
  name: "DictDropdownMenu"
}, {
  __name: "index",
  props: {
    modelValue: {
      type: Object,
      default: () => {
      }
    },
    data: {
      type: Array
    }
  },
  emits: ["dictChange", "update:modelValue"],
  setup(e, { expose: r, emit: s }) {
    const t = s, n = e, { data: a, modelValue: l } = toRefs(n), c = ref({}), i = ref([]), u = () => {
      var x, U;
      const k = {};
      let L = [];
      for (let le = 0; le < a.value.length; le++) {
        const J = a.value[le], j = {
          ...J,
          props: {
            ...J.props
          }
        }, te = (x = l.value) == null ? void 0 : x[J.fieldName];
        k[J.fieldName] = te !== void 0 ? te : ((U = J == null ? void 0 : J.props) == null ? void 0 : U.modelValue) !== void 0 ? J.props.modelValue : "", L.push(j);
      }
      i.value = L, c.value = JSON.parse(JSON.stringify(k));
    }, f = ref(!1);
    watch(c, () => {
      f.value = !0, t("update:modelValue", c.value);
    }, {
      immediate: !0,
      deep: !0
    }), watch(l, () => {
      f.value || u(), f.value = !1;
    }, {
      deep: !0
    });
    const y = () => {
      t("dictChange", c.value);
    };
    watch(a, () => {
      u();
    }, {
      immediate: !0,
      deep: !0
    });
    const O = ref(null), _ = () => O.value, p = ref([]);
    return r({ getVanDropdownMenuRef: _, getVanDropdownItemRefs: () => p.value }), (k, L) => (openBlock(), createBlock(unref(DropdownMenu), mergeProps({
      ref_key: "VanDropdownMenuRef",
      ref: O
    }, k.$attrs), {
      default: withCtx(() => [
        (openBlock(!0), createElementBlock(Fragment, null, renderList(i.value, (x, U) => {
          var le;
          return openBlock(), createBlock(unref(_sfc_main$c), mergeProps({
            ref_for: !0,
            ref: (J) => {
              J && (p.value[U] = J);
            },
            key: U
          }, x.props, {
            modelValue: c.value[x.fieldName],
            "onUpdate:modelValue": (J) => c.value[x.fieldName] = J,
            onDictChange: y
          }), createSlots({ _: 2 }, [
            renderList((le = x == null ? void 0 : x.props) == null ? void 0 : le.slotList, (J, j) => ({
              name: J.slotName,
              fn: withCtx((te) => [
                (openBlock(), createBlock(_sfc_main$u, {
                  key: j,
                  render: J.render,
                  scope: te,
                  formData: c.value
                }, null, 8, ["render", "scope", "formData"]))
              ])
            }))
          ]), 1040, ["modelValue", "onUpdate:modelValue"]);
        }), 128))
      ]),
      _: 1
    }, 16));
  }
});
_sfc_main$b.install = function(e, r = "Dict") {
  const s = _sfc_main$b.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$b);
};
const __vite_glob_0_16 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$b
}, Symbol.toStringTag, { value: "Module" })), _hoisted_1$5 = ["id"], _sfc_main$a = /* @__PURE__ */ Object.assign({
  name: "DictField",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    // field是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // field是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    // 是否脱敏默认为 true  配置为 false时  将不脱敏  只读模式下 如需脱敏与不脱敏切换 修改此参数值即可
    isMask: {
      type: Boolean,
      default: !0
    },
    defaultVal: {
      type: [String, Number],
      default: null
    },
    // 默认值是否开启 校验 不可编辑时才显示
    openDefaultValJudge: {
      type: Boolean,
      default: !0
    },
    // 脱敏类型
    maskType: {
      type: [String, Array, Object],
      default: ""
    },
    maskStart: {
      type: [Number, String]
    },
    maskEnd: {
      type: [Number, String]
    },
    maskMiddle: {
      type: [Number, String]
    },
    maskSymbol: {
      type: String,
      default: "*"
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["update:modelValue"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = s, a = inject(FORM_KEY, null), l = ref(""), c = ref(""), i = ref(!1), u = ref(!1), f = e, { openDefaultValJudge: y, inheritStyle: O, inheritClass: _, isMask: p, defaultVal: N, maskType: k, maskStart: L, maskEnd: x, maskMiddle: U, maskSymbol: le, modelValue: J } = toRefs(f), j = (E) => {
      if (isDef(f[E]))
        return f[E];
      if (a && isDef(a.props[E]))
        return a.props[E];
    }, te = ref(!1), z = ref(""), H = computed(() => {
      const E = !!j("disabled"), ae = !!j("readonly");
      return !!(E || ae);
    }), S = computed(() => {
      const E = !H.value && y.value ? "" : N.value;
      if (k.value) {
        if (Array.isArray(k.value))
          return {
            start: L.value || k.value[0] || 0,
            middle: U.value || k.value[1] || 0,
            end: x.value || k.value[2] || 0,
            symbol: le.value || k.value[3] || "*",
            defaultVal: E
          };
        if (typeof k.value == "object") {
          const ae = {
            start: L.value || 0,
            middle: U.value || 0,
            end: x.value || 0,
            symbol: le.value || "*",
            defaultVal: E
          };
          return Object.assign(ae, k.value);
        } else
          return k.value;
      } else
        return {
          start: L.value || 0,
          middle: U.value || 0,
          end: x.value || 0,
          symbol: le.value || "*",
          defaultVal: E
        };
    }), m = computed(() => !!k.value || !!L.value || !!U.value || !!x.value), v = () => {
      if (i.value = !1, m.value && p.value) {
        const E = Desensitization(J.value, S.value);
        l.value = E, u.value = !0;
      }
    };
    watch(() => J, (E) => {
      if (i.value)
        return;
      v();
      const ae = !H.value && y.value ? "" : N.value;
      c.value = E.value || E.value === 0 ? E.value : ae;
    }, {
      immediate: !0,
      deep: !0
    }), watch(c, (E, ae) => {
      E !== ae && n("update:modelValue", E);
    }), watch(H, (E) => {
      E ? p.value ? v() : u.value = !1 : v();
    }, {
      immediate: !0
    }), watch(p, (E) => {
      E ? v() : u.value = !1;
    });
    const P = () => {
      if (te.value) {
        c.value = z.value;
        return;
      }
      c.value = "";
    }, G = computed(() => {
      const E = {};
      return Object.entries(t).forEach(([ae, Z]) => {
        const R = ToKebabCase(ae), C = ToCamelCase(R);
        let V = !1;
        _.value || (R === "class" ? V = !0 : R === "field-class" && (E.class = Z, V = !0)), !V && !O.value && (R === "style" ? V = !0 : R === "field-style" && (E.style = Z, V = !0)), V || (E[C] = Z);
      }), E;
    }), Q = () => {
      (!isDef(t.clearTrigger) || t.clearTrigger === "focus") && (te.value = !0, z.value = c.value, setTimeout(() => {
        z.value = "", te.value = !1;
      }, 520)), i.value = !0, !H.value && (u.value = !1);
    }, I = ref(null), w = () => I.value, M = ref(null);
    return r({ getVanFieldRef: w, getVanFieldRefMask: () => M.value }), (E, ae) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-field-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", E.$attrs.class]),
      style: normalizeStyle(E.$attrs.style),
      id: E.$attrs.id
    }, [
      createVNode(unref(Field$1), mergeProps({
        ref_key: "VanFieldRef",
        ref: I
      }, G.value, {
        readonly: e.readonly,
        disabled: e.disabled,
        required: e.required,
        modelValue: c.value,
        "onUpdate:modelValue": ae[0] || (ae[0] = (Z) => c.value = Z),
        onFocus: Q,
        onBlur: v,
        onClear: P
      }), createSlots({ _: 2 }, [
        renderList(E.$slots, (Z, R, C) => ({
          name: R,
          fn: withCtx((V) => [
            renderSlot(E.$slots, R, mergeProps({ key: C }, V), void 0, !0)
          ])
        }))
      ]), 1040, ["readonly", "disabled", "required", "modelValue"]),
      m.value ? withDirectives((openBlock(), createBlock(unref(Field$1), mergeProps({
        key: 0,
        ref_key: "VanFieldRefMask",
        ref: M,
        name: E.$attrs.name && E.$attrs.name + "Camouflage"
      }, G.value, {
        readonly: e.readonly,
        disabled: e.disabled,
        required: e.required,
        rules: [],
        class: "camouflage",
        modelValue: l.value,
        "onUpdate:modelValue": ae[1] || (ae[1] = (Z) => l.value = Z)
      }), createSlots({ _: 2 }, [
        renderList(E.$slots, (Z, R, C) => ({
          name: R,
          fn: withCtx((V) => [
            renderSlot(E.$slots, R, mergeProps({ key: C }, V), void 0, !0)
          ])
        }))
      ]), 1040, ["name", "readonly", "disabled", "required", "modelValue"])), [
        [vShow, u.value]
      ]) : createCommentVNode("", !0)
    ], 14, _hoisted_1$5));
  }
}), dictComponent$3 = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-b2958e9f"]]);
dictComponent$3.install = function(e, r = "Dict") {
  const s = dictComponent$3.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent$3);
};
const __vite_glob_0_17 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent$3
}, Symbol.toStringTag, { value: "Module" })), _hoisted_1$4 = ["id"], _sfc_main$9 = /* @__PURE__ */ Object.assign({
  name: "DictList",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    // list是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // list是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    // 是否启用下拉刷新
    enablePullRefresh: {
      type: Boolean,
      default: !0
    },
    // 获取数据的Promise函数 (page, pageSize) => Promise
    fetchData: {
      type: Function,
      required: !0
    },
    // 每页条数
    pageSize: {
      type: Number,
      default: 10
    },
    // 初始是否加载数据
    immediateLoad: {
      type: Boolean,
      default: !0
    },
    validateSearchParamsFun: {
      type: Function,
      default: () => !0
    }
  },
  setup(e, { expose: r }) {
    const s = useAttrs(), t = useSlots(), n = e, { inheritStyle: a, inheritClass: l, enablePullRefresh: c, pageSize: i, immediateLoad: u, validateSearchParamsFun: f } = toRefs(n), y = ref(!1), O = ref([]), _ = ref(0), p = ref(!1), N = ref(!0), k = ref(!1), L = ref(null), x = () => {
      O.value = [], _.value = 0, N.value = !0, p.value = !1, k.value = !1, L.value = null;
    }, U = async () => {
      let w = !0;
      if (u.value || (w = f.value()), !w) {
        x();
        return;
      }
      _.value++, L.value && (console.log("检测到新请求，取消旧请求"), L.value.abort("检测到新请求，取消旧请求"));
      const M = new AbortController();
      L.value = M;
      try {
        const K = await n.fetchData(
          _.value,
          i.value,
          M.signal
          // 新增：传递取消信号
        ).catch(() => {
          L.value = null;
        });
        if (L.value !== M) {
          console.log("这是旧请求 ");
          return;
        }
        (k.value || y.value) && (O.value = [], k.value = !1, y.value = !1), O.value = O.value.concat(K.list), p.value = !1, O.value.length >= K.total && (N.value = !0), L.value = null;
      } catch (K) {
        if (p.value = !1, K.name === "AbortError") {
          console.log("旧请求已被取消");
          return;
        }
      }
    }, le = () => {
      y.value = !0, N.value = !1, p.value = !0, _.value = 0, U();
    }, J = () => {
      le();
    };
    onMounted(() => {
      u.value && J();
    });
    const j = computed(() => {
      const w = {};
      return Object.entries(s).forEach(([M, K]) => {
        const E = ToKebabCase(M);
        if (!E.startsWith("pull-refresh-") && !E.startsWith("on-pull-refresh-") && !E.startsWith("empty-") && !E.startsWith("on-empty-")) {
          const ae = ToCamelCase(E);
          let Z = !1;
          l.value || (E === "class" ? Z = !0 : E === "list-class" && (w.class = K, Z = !0)), !Z && !a.value && (E === "style" ? Z = !0 : E === "list-style" && (w.style = K, Z = !0)), Z || (w[ae] = K);
        }
      }), w;
    }), te = computed(() => {
      const w = {};
      return Object.entries(s).forEach(([M, K]) => {
        const E = ToKebabCase(M);
        if (E.startsWith("pull-refresh-") || E.startsWith("on-pull-refresh-")) {
          const ae = ToCamelCase(E.replace("pull-refresh-", ""));
          w[ae] = K;
        }
      }), w;
    }), z = computed(() => {
      const w = {};
      return Object.entries(s).forEach(([M, K]) => {
        const E = ToKebabCase(M);
        if (E.startsWith("empty-") || E.startsWith("on-empty-")) {
          const ae = ToCamelCase(E.replace("empty-", ""));
          w[ae] = K;
        }
      }), w;
    }), H = computed(() => {
      const w = {};
      return Object.entries(t).forEach(([M, K]) => {
        if (M.startsWith("pull-refresh-")) {
          const E = M.replace("pull-refresh-", "");
          w[E] = {
            originalName: M,
            slotContent: K
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), w;
    }), S = computed(() => {
      const w = {};
      return Object.entries(t).forEach(([M, K]) => {
        if (M.startsWith("empty-")) {
          const E = M.replace("empty-", "");
          w[E] = {
            originalName: M,
            slotContent: K
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), w;
    }), m = ref(null), v = () => m.value, P = ref(null), G = () => P.value, Q = ref(null);
    return r({ handleSearch: J, reset: x, getVanListRef: v, getVanPullRefreshRef: G, getVanEmptyRef: () => Q.value }), (w, M) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-list-dict", w.$attrs.class]),
      style: normalizeStyle(w.$attrs.style),
      id: w.$attrs.id
    }, [
      renderSlot(w.$slots, "search", {}, void 0, !0),
      unref(c) ? (openBlock(), createBlock(unref(PullRefresh), mergeProps({
        key: 0,
        ref_key: "VanPullRefreshRef",
        ref: P,
        class: ["content-wrap", k.value ? "refreshing" : ""],
        modelValue: k.value,
        "onUpdate:modelValue": M[2] || (M[2] = (K) => k.value = K)
      }, te.value, { onRefresh: le }), createSlots({
        default: withCtx(() => [
          createVNode(unref(List$1), mergeProps({
            ref_key: "VanListRef",
            ref: m,
            class: { "hide-finished-text": O.value.length === 0 && !k.value && !p.value }
          }, j.value, {
            loading: p.value,
            "onUpdate:loading": M[0] || (M[0] = (K) => p.value = K),
            finished: N.value,
            "onUpdate:finished": M[1] || (M[1] = (K) => N.value = K),
            "immediate-check": !1,
            onLoad: U
          }), createSlots({
            default: withCtx(() => [
              O.value.length > 0 ? (openBlock(!0), createElementBlock(Fragment, { key: 0 }, renderList(O.value, (K, E) => renderSlot(w.$slots, "list-item", {
                key: E,
                item: K,
                index: E
              }, void 0, !0)), 128)) : !p.value && !k.value ? withDirectives((openBlock(), createBlock(unref(Empty), mergeProps({
                key: 1,
                ref_key: "VanEmptyRef",
                ref: Q
              }, z.value), createSlots({ _: 2 }, [
                renderList(S.value, (K, E, ae) => ({
                  name: E,
                  fn: withCtx((Z) => [
                    renderSlot(w.$slots, K.originalName, mergeProps({ key: ae }, Z), void 0, !0)
                  ])
                }))
              ]), 1040)), [
                [vShow, O.value.length === 0 && !k.value && !p.value]
              ]) : createCommentVNode("", !0)
            ]),
            _: 2
          }, [
            renderList(w.$slots, (K, E, ae) => ({
              name: E,
              fn: withCtx((Z) => [
                !E.startsWith("pull-refresh-") && !E.startsWith("empty-") ? renderSlot(w.$slots, E, normalizeProps(mergeProps({ key: 0 }, Z)), void 0, !0) : createCommentVNode("", !0)
              ])
            }))
          ]), 1040, ["class", "loading", "finished"])
        ]),
        _: 2
      }, [
        renderList(H.value, (K, E, ae) => ({
          name: E,
          fn: withCtx((Z) => [
            renderSlot(w.$slots, K.originalName, mergeProps({ key: ae }, Z), void 0, !0)
          ])
        }))
      ]), 1040, ["class", "modelValue"])) : (openBlock(), createBlock(unref(List$1), mergeProps({
        key: 1,
        ref_key: "VanListRef",
        ref: m,
        loading: p.value,
        "onUpdate:loading": M[3] || (M[3] = (K) => p.value = K),
        finished: N.value,
        "onUpdate:finished": M[4] || (M[4] = (K) => N.value = K),
        "immediate-check": !1
      }, j.value, { onLoad: U }), createSlots({
        default: withCtx(() => [
          O.value.length > 0 ? (openBlock(!0), createElementBlock(Fragment, { key: 0 }, renderList(O.value, (K, E) => renderSlot(w.$slots, "list-item", {
            key: E,
            item: K,
            index: E
          }, void 0, !0)), 128)) : p.value ? createCommentVNode("", !0) : withDirectives((openBlock(), createBlock(unref(Empty), mergeProps({
            key: 1,
            ref_key: "VanEmptyRef",
            ref: Q
          }, z.value), createSlots({ _: 2 }, [
            renderList(S.value, (K, E, ae) => ({
              name: E,
              fn: withCtx((Z) => [
                renderSlot(w.$slots, K.originalName, mergeProps({ key: ae }, Z), void 0, !0)
              ])
            }))
          ]), 1040)), [
            [vShow, O.value.length === 0 && !p.value]
          ])
        ]),
        _: 2
      }, [
        renderList(w.$slots, (K, E, ae) => ({
          name: E,
          fn: withCtx((Z) => [
            !E.startsWith("pull-refresh-") && !E.startsWith("empty-") ? renderSlot(w.$slots, E, normalizeProps(mergeProps({ key: 0 }, Z)), void 0, !0) : createCommentVNode("", !0)
          ])
        }))
      ]), 1040, ["loading", "finished"]))
    ], 14, _hoisted_1$4));
  }
}), dictComponent$2 = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-32561746"]]);
dictComponent$2.install = function(e, r = "Dict") {
  const s = dictComponent$2.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent$2);
};
const __vite_glob_0_18 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent$2
}, Symbol.toStringTag, { value: "Module" })), _hoisted_1$3 = ["id"], _hoisted_2$2 = { class: "van-picker__toolbar" }, _hoisted_3$2 = { class: "van-ellipsis van-picker__title" }, _sfc_main$8 = /* @__PURE__ */ Object.assign({
  name: "DictMultipleSelect",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    showEmpty: {
      type: Boolean,
      default: !0
    },
    emptyImage: {
      type: String,
      default: "default"
    },
    emptyImageSize: {
      type: [Number, String, Array]
    },
    emptyDescription: {
      type: String,
      default: "暂无数据"
    },
    searchEmptyDescription: {
      type: String,
      default: "未匹配到相关数据"
    },
    searchPlaceholder: {
      type: String,
      default: "请输入搜索关键词"
    },
    filterable: {
      type: Boolean,
      default: !1
    },
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    // field是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // field是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    popupConfirmButtonText: {
      type: String,
      default: ""
    },
    popupCancelButtonText: {
      type: String,
      default: ""
    },
    popupTitle: {
      type: String,
      default: ""
    },
    popupRound: {
      type: Boolean,
      default: !0
    },
    popupPosition: {
      type: String,
      default: "bottom",
      validator(e) {
        return ["top", "bottom", "left", "right", "center"].includes(e);
      }
    },
    // 展示右边箭头
    showArrow: {
      type: Boolean,
      default: !0
    },
    // 是否展示清理
    clearable: {
      type: Boolean,
      default: !1
    },
    spacer: {
      type: String,
      default: ","
    },
    height: {
      type: String,
      default: "40vh"
    },
    data: {
      type: Array
    },
    //格式化数据
    format: {
      type: Object,
      default: () => ({
        label: "label",
        value: "value",
        disabled: "disabled"
      })
    },
    //是否返回键值
    keyValue: {
      type: Boolean,
      default: !1
    },
    dictType: {
      type: [String, Object]
    },
    //请求的码表值
    modelValue: {},
    //接受外部v-model传入的值
    disabledObj: {
      type: Object
    },
    //过滤函数
    filterDataFun: {
      type: Function
    },
    //禁用函数
    disabledDataFun: {
      type: Function
    },
    defaultVal: {
      type: [String, Number],
      default: null
    },
    //认值 默是否开启 校验 不可编辑时才显示
    openDefaultValJudge: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["dictChange", "update:modelValue", "popup-cancel", "popup-confirm"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = s, l = e, { openDefaultValJudge: c, defaultVal: i, showEmpty: u, emptyImage: f, emptyImageSize: y, emptyDescription: O, searchEmptyDescription: _, searchPlaceholder: p, filterable: N, inheritStyle: k, inheritClass: L, popupConfirmButtonText: x, popupCancelButtonText: U, popupTitle: le, popupRound: J, popupPosition: j, showArrow: te, clearable: z, spacer: H, height: S, data: m, format: v, keyValue: P, dictType: G, modelValue: Q, disabledObj: I, filterDataFun: w, disabledDataFun: M } = toRefs(l);
    let K = ref(!1), E = ref([]), ae = ref(""), Z = ref([]);
    const R = reactive({ list: [] }), C = ref(""), V = toRaw(store.state.dictConfig), $ = inject(FORM_KEY, null), A = (Y) => {
      if (isDef(l[Y]))
        return l[Y];
      if ($ && isDef($.props[Y]))
        return $.props[Y];
    }, q = (Y) => {
      R.list = JSON.parse(JSON.stringify(Y)), R.list.length > 0 && R.list[0][v.value.value] ? R.list = R.list.map((re) => ({
        [V.format.value]: re[v.value.value],
        [V.format.label]: re[v.value.label],
        [V.format.disabled]: re[v.value.disabled],
        ...re
      })) : R.list = R.list.map((re) => ({
        [V.format.value]: re,
        [V.format.label]: re,
        [V.format.disabled]: !1
      }));
    }, ne = computed(() => store.state.isGettingAllDictTypes), de = computed(() => store.state.isGettingDictTypes), ee = computed(() => R.list.filter((Y) => E.value.includes(Y[V.format.value]))), De = computed(() => {
      const Y = !!A("disabled"), re = !!A("readonly");
      return !(Y || re);
    }), _e = computed(() => ee.value.length > 0 ? ee.value.map((Y) => Y[V.format.label]).join(H.value) : De.value && c.value ? "" : i.value);
    watch(de, (Y) => {
      !Y.includes(G.value) && !(m != null && m.value) && $e();
    }), watch(ne, (Y) => {
      !Y && !(m != null && m.value) && $e();
    }), watch(() => Q, (Y) => {
      E.value = Y.value;
    }, {
      immediate: !0,
      deep: !0
    }), watch(E, (Y, re) => {
      Y !== re && a("update:modelValue", Y);
    }), watch(K, async (Y) => {
      Y || (C.value = ""), await nextTick(), Z.value = E.value;
    }), watch(m, (Y) => {
      Y && q(Y);
    }, {
      immediate: !0
      // 首次执行
    });
    const Ve = () => {
      De.value && (K.value = !0);
    }, Fe = () => {
      K.value = !1, a("popup-cancel", E);
    }, Ce = (Y) => {
      if (E.value = Y, K.value = !1, !P.value)
        setTimeout(() => {
          a("dictChange", E.value), a("popup-confirm", Y);
        }, 0);
      else {
        const re = R.list.filter((me) => Y.includes(me[V.format.value]));
        setTimeout(() => {
          a("dictChange", re), a("popup-confirm", Y);
        }, 0);
      }
    }, $e = async () => {
      if (!G.value || m.value && m.value.length >= 0)
        return;
      let Y = [];
      if (typeof G.value == "object") {
        ae.value = G.value.type;
        const re = await store.actions.getDictDataObj(ae.value);
        Y = [].concat(re[ae.value]);
        const {
          filters: me,
          filterType: fe = V.format.value,
          reverse: we = !1
        } = G.value, Be = typeof me == "string" ? me.split(",") : me;
        we ? Y = Y.filter((je) => !Be.includes(je[fe])) : Y = Y.filter((je) => Be.includes(je[fe]));
      } else {
        ae.value = G.value;
        const re = await store.actions.getDictDataObj(ae.value);
        Y = [].concat(re[ae.value]);
      }
      if (w.value && (Y = w.value(Y)), M.value)
        Y = Y.map((re) => ({
          ...re,
          [V.format.disabled]: M.value(re)
        }));
      else if (I.value) {
        const {
          disabledValues: re,
          disabledType: me = V.format.value,
          reverse: fe = !1
        } = I.value, we = typeof re == "string" ? re.split(",") : re;
        fe ? Y = Y.map((Be) => {
          const je = JSON.parse(JSON.stringify(Be));
          return je[V.format.disabled] = !we.includes(je[me]) || je[V.format.disabled], je;
        }) : Y = Y.map((Be) => {
          const je = JSON.parse(JSON.stringify(Be));
          return je[V.format.disabled] = we.includes(je[me]) || je[V.format.disabled], je;
        });
      }
      R.list = Y;
    }, Oe = computed(() => !N.value || !C.value ? R.list : R.list.filter((Y) => Y[V.format.label].includes(C.value) || Z.value.includes(Y[V.format.value]))), ue = (Y, re) => {
      re[V.format.disabled] || oe.value[Y].toggle();
    }, ve = async () => {
      E.value = [], await nextTick(), a("dictChange", []);
    }, ye = computed(() => {
      const Y = t.arrowDirection || t["arrow-direction"];
      return Y ? `arrow-${Y}` : "arrow";
    });
    onMounted(() => {
      m != null && m.value || $e();
    });
    const ge = computed(() => {
      const Y = {};
      return Object.entries(t).forEach(([re, me]) => {
        const fe = ToKebabCase(re);
        if (fe.startsWith("popup-") || fe.startsWith("on-popup-")) {
          const we = ToCamelCase(fe.replace("popup-", ""));
          Y[we] = me;
        }
      }), Y;
    }), ie = computed(() => {
      const Y = {};
      return Object.entries(t).forEach(([re, me]) => {
        const fe = ToKebabCase(re);
        if (fe.startsWith("cell-group-") || fe.startsWith("on-cell-group-")) {
          const we = ToCamelCase(fe.replace("cell-group-", ""));
          Y[we] = me;
        }
      }), Y;
    }), ce = computed(() => {
      const Y = {};
      return Object.entries(t).forEach(([re, me]) => {
        const fe = ToKebabCase(re);
        if (fe.startsWith("cell-") && !fe.startsWith("cell-group-") || fe.startsWith("on-cell-") && !fe.startsWith("on-cell-group-")) {
          const we = ToCamelCase(fe.replace("cell-", ""));
          Y[we] = me;
        }
      }), Y;
    }), he = computed(() => {
      const Y = {};
      return Object.entries(t).forEach(([re, me]) => {
        const fe = ToKebabCase(re);
        if (fe.startsWith("search-") || fe.startsWith("on-search-")) {
          const we = ToCamelCase(fe.replace("search-", ""));
          Y[we] = me;
        }
      }), Y;
    }), pe = computed(() => {
      const Y = {};
      return Object.entries(n).forEach(([re, me]) => {
        if (re.startsWith("search-")) {
          const fe = re.replace("search-", "");
          Y[fe] = {
            originalName: re,
            slotContent: me
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), Y;
    }), Se = computed(() => {
      const Y = {};
      return Object.entries(t).forEach(([re, me]) => {
        const fe = ToKebabCase(re);
        if (fe.startsWith("checkbox-") && !fe.startsWith("checkbox-group-") || fe.startsWith("on-checkbox-") && !fe.startsWith("on-checkbox-group-")) {
          const we = ToCamelCase(fe.replace("checkbox-", ""));
          Y[we] = me;
        }
      }), Y;
    }), ke = computed(() => {
      const Y = {};
      return Object.entries(t).forEach(([re, me]) => {
        const fe = ToKebabCase(re);
        if (fe.startsWith("checkbox-group-") || fe.startsWith("on-checkbox-group-")) {
          const we = ToCamelCase(fe.replace("checkbox-group-", ""));
          Y[we] = me;
        }
      }), Y;
    }), Ae = computed(() => {
      const Y = {};
      return Object.entries(n).forEach(([re, me]) => {
        if (re.startsWith("popup-")) {
          const fe = re.replace("popup-", "");
          Y[fe] = {
            originalName: re,
            slotContent: me
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), Y;
    }), Pe = computed(() => {
      const Y = {};
      return Object.entries(n).forEach(([re, me]) => {
        if (re.startsWith("cell-") && !re.startsWith("cell-group-")) {
          const fe = re.replace("cell-", "");
          Y[fe] = {
            originalName: re,
            slotContent: me
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), Y;
    }), xe = computed(() => {
      const Y = {};
      return Object.entries(n).forEach(([re, me]) => {
        if (re.startsWith("cell-group-")) {
          const fe = re.replace("cell-group-", "");
          Y[fe] = {
            originalName: re,
            slotContent: me
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), Y;
    }), Ee = computed(() => {
      const Y = {};
      return Object.entries(n).forEach(([re, me]) => {
        if (re.startsWith("checkbox-") && !re.startsWith("checkbox-group-")) {
          const fe = re.replace("checkbox-", "");
          Y[fe] = {
            originalName: re,
            slotContent: me
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), Y;
    }), Ne = computed(() => {
      const Y = {};
      return Object.entries(t).forEach(([re, me]) => {
        const fe = ToKebabCase(re);
        if (!fe.startsWith("cell-") && !fe.startsWith("on-cell-") && !fe.startsWith("popup-") && !fe.startsWith("on-popup-") && !fe.startsWith("checkbox-") && !fe.startsWith("on-checkbox-")) {
          const we = ToCamelCase(fe);
          let Be = !1;
          L.value || (fe === "class" ? Be = !0 : fe === "field-class" && (Y.class = me, Be = !0)), !Be && !k.value && (fe === "style" ? Be = !0 : fe === "field-style" && (Y.style = me, Be = !0)), Be || (Y[we] = me);
        }
      }), Y;
    }), Re = computed(() => {
      const Y = {};
      return Object.entries(n).forEach(([re, me]) => {
        if (re.startsWith("empty-")) {
          const fe = re.replace("empty-", "");
          Y[fe] = {
            originalName: re,
            slotContent: me
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), Y;
    }), oe = ref([]), F = () => oe.value, g = ref([]), B = () => g.value, W = ref(null), D = () => W.value, o = ref(null), d = () => o.value, b = ref(null), T = () => b.value, X = ref(null), se = () => X.value, be = ref(null);
    return r({ getVanCheckboxRefs: F, getVanCellRefs: B, getVanCellGroupRef: D, getVanCheckboxGroupRef: d, getVanPopupRef: T, getVanFieldRef: se, getVanSearchRef: () => be.value }), (Y, re) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-multiple-select-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", Y.$attrs.class]),
      style: normalizeStyle(Y.$attrs.style),
      id: Y.$attrs.id
    }, [
      createVNode(unref(Field$1), mergeProps({
        ref_key: "VanFieldRef",
        ref: X
      }, Ne.value, {
        readonly: "",
        disabled: e.disabled,
        required: e.required,
        "is-link": De.value && unref(te),
        modelValue: _e.value,
        "onUpdate:modelValue": re[0] || (re[0] = (me) => _e.value = me),
        onClick: Ve
      }), createSlots({ _: 2 }, [
        renderList(Y.$slots, (me, fe, we) => ({
          name: fe,
          fn: withCtx((Be) => [
            !fe.startsWith("checkbox-") && !fe.startsWith("cell-") && !fe.startsWith("popup-") ? renderSlot(Y.$slots, fe, normalizeProps(mergeProps({ key: 0 }, Be)), void 0, !0) : createCommentVNode("", !0)
          ])
        })),
        De.value ? {
          name: "right-icon",
          fn: withCtx(() => {
            var me;
            return [
              unref(E) && ((me = unref(E)) != null && me.length) && unref(z) ? (openBlock(), createBlock(unref(Icon), {
                key: 0,
                class: "van-badge__wrapper van-field__clear",
                name: "clear",
                onClick: withModifiers(ve, ["stop"])
              })) : withDirectives((openBlock(), createBlock(unref(Icon), {
                class: "van-badge__wrapper van-cell__right-icon",
                key: ye.value,
                name: ye.value
              }, null, 8, ["name"])), [
                [vShow, !unref(te)]
              ])
            ];
          }),
          key: "0"
        } : void 0
      ]), 1040, ["disabled", "required", "is-link", "modelValue"]),
      createVNode(unref(Popup), mergeProps({
        ref_key: "VanPopupRef",
        ref: b,
        show: unref(K),
        "onUpdate:show": re[4] || (re[4] = (me) => isRef(K) ? K.value = me : K = me)
      }, ge.value, {
        round: unref(J),
        position: unref(j)
      }), createSlots({
        default: withCtx(() => [
          unref(N) ? (openBlock(), createBlock(unref(Search), mergeProps({
            key: 0,
            ref_key: "VanSearchRef",
            ref: be,
            modelValue: C.value,
            "onUpdate:modelValue": re[1] || (re[1] = (me) => C.value = me),
            placeholder: unref(p),
            "label-align": "left"
          }, he.value), createSlots({ _: 2 }, [
            renderList(pe.value, (me, fe, we) => ({
              name: fe,
              fn: withCtx((Be) => [
                renderSlot(Y.$slots, me.originalName, mergeProps({ key: we }, Be), void 0, !0)
              ])
            }))
          ]), 1040, ["modelValue", "placeholder"])) : createCommentVNode("", !0),
          createElementVNode("div", _hoisted_2$2, [
            createElementVNode("button", {
              type: "button",
              class: "van-picker__cancel",
              onClick: Fe
            }, toDisplayString(unref(U) || Y.$attrs.cancelButtonText || Y.$attrs["cancel-button-text"] || "取消"), 1),
            createElementVNode("div", _hoisted_3$2, toDisplayString(unref(le) || Y.$attrs.title), 1),
            createElementVNode("button", {
              type: "button",
              class: "van-picker__confirm",
              onClick: re[2] || (re[2] = (me) => Ce(unref(Z)))
            }, toDisplayString(unref(x) || Y.$attrs.confirmButtonText || Y.$attrs["confirm-button-text"] || "确定"), 1)
          ]),
          createVNode(unref(CheckboxGroup), mergeProps({
            ref_key: "VanCheckboxGroupRef",
            ref: o,
            class: "checkbox-box"
          }, ke.value, {
            style: { height: unref(S) },
            modelValue: unref(Z),
            "onUpdate:modelValue": re[3] || (re[3] = (me) => isRef(Z) ? Z.value = me : Z = me)
          }), {
            default: withCtx(() => [
              createVNode(unref(CellGroup), mergeProps({
                ref_key: "VanCellGroupRef",
                ref: W
              }, ie.value), createSlots({
                default: withCtx(() => [
                  (openBlock(!0), createElementBlock(Fragment, null, renderList(Oe.value, (me, fe) => (openBlock(), createBlock(unref(Cell$1), mergeProps({
                    ref_for: !0,
                    ref: (we) => {
                      we && (g.value[fe] = we);
                    }
                  }, ce.value, {
                    clickable: "",
                    key: me[unref(V).format.value],
                    title: me[unref(V).format.label],
                    onClick: withModifiers((we) => ue(fe, me), ["stop"])
                  }), createSlots({
                    "right-icon": withCtx(() => [
                      createVNode(unref(Checkbox$1), mergeProps({
                        ref_for: !0,
                        ref: (we) => {
                          we && (oe.value[fe] = we);
                        }
                      }, Se.value, {
                        style: { "pointer-events": "none" },
                        disabled: me[unref(V).format.disabled],
                        name: me[unref(V).format.value]
                      }), createSlots({ _: 2 }, [
                        renderList(Ee.value, (we, Be, je) => ({
                          name: Be,
                          fn: withCtx((Le) => [
                            renderSlot(Y.$slots, we.originalName, mergeProps({ key: je }, Le), void 0, !0)
                          ])
                        }))
                      ]), 1040, ["disabled", "name"])
                    ]),
                    _: 2
                  }, [
                    renderList(Pe.value, (we, Be, je) => ({
                      name: Be,
                      fn: withCtx((Le) => [
                        renderSlot(Y.$slots, we.originalName, mergeProps({ key: je }, Le), void 0, !0)
                      ])
                    }))
                  ]), 1040, ["title", "onClick"]))), 128))
                ]),
                _: 2
              }, [
                renderList(xe.value, (me, fe, we) => ({
                  name: fe,
                  fn: withCtx((Be) => [
                    renderSlot(Y.$slots, me.originalName, mergeProps({ key: we }, Be), void 0, !0)
                  ])
                }))
              ]), 1040)
            ]),
            _: 3
          }, 16, ["style", "modelValue"]),
          unref(u) ? withDirectives((openBlock(), createBlock(unref(Empty), {
            key: 1,
            class: normalizeClass(["van-multiple-select-dict", R.list.length === 0 ? "" : "search-empty"]),
            image: unref(f),
            "image-size": unref(y),
            description: R.list.length === 0 ? unref(O) : unref(_)
          }, createSlots({ _: 2 }, [
            renderList(Re.value, (me, fe, we) => ({
              name: fe,
              fn: withCtx((Be) => [
                renderSlot(Y.$slots, me.originalName, mergeProps({ key: we }, Be), void 0, !0)
              ])
            }))
          ]), 1032, ["class", "image", "image-size", "description"])), [
            [vShow, Oe.value.length === 0]
          ]) : createCommentVNode("", !0)
        ]),
        _: 2
      }, [
        renderList(Ae.value, (me, fe, we) => ({
          name: fe,
          fn: withCtx((Be) => [
            renderSlot(Y.$slots, me.originalName, mergeProps({ key: we }, Be), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ], 14, _hoisted_1$3));
  }
}), dictComponent$1 = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-2f50a373"]]);
dictComponent$1.install = function(e, r = "Dict") {
  const s = dictComponent$1.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent$1);
};
const __vite_glob_0_19 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent$1
}, Symbol.toStringTag, { value: "Module" })), _sfc_main$7 = /* @__PURE__ */ Object.assign({
  name: "DictPopover"
}, {
  __name: "index",
  props: {
    data: {
      type: Array
    },
    //是否返回键值
    keyValue: {
      type: Boolean,
      default: !1
    },
    dictType: {
      type: [String, Object]
    },
    //请求的码表值
    disabledObj: {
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
  },
  emits: ["dictChange"],
  setup(e, { expose: r, emit: s }) {
    const t = s, n = e, { data: a, keyValue: l, dictType: c, disabledObj: i, filterDataFun: u, disabledDataFun: f } = toRefs(n);
    let y = ref("");
    const O = reactive({ list: [] }), _ = toRaw(store.state.dictConfig), p = (J) => {
      var j;
      O.list = JSON.parse(JSON.stringify(J)), O.list.length > 0 && ((j = O.list[0]) != null && j.text) || (O.list = O.list.map((te) => ({
        text: te,
        [_.format.value]: te
      })));
    }, N = computed(() => store.state.isGettingAllDictTypes), k = computed(() => store.state.isGettingDictTypes);
    watch(k, (J) => {
      !J.includes(c.value) && !(a != null && a.value) && x();
    }), watch(N, (J) => {
      !J && !(a != null && a.value) && x();
    }), watch(a, (J) => {
      J && p(J);
    }, {
      immediate: !0
      // 首次执行
    });
    const L = (J) => {
      l.value ? t("dictChange", J) : t("dictChange", J[_.format.value]);
    }, x = async () => {
      if (!c.value || a.value && a.value.length >= 0)
        return;
      let J = [];
      if (typeof c.value == "object") {
        y.value = c.value.type;
        const j = await store.actions.getDictDataObj(y.value);
        J = [].concat(j[y.value]);
        const {
          filters: te,
          filterType: z = _.format.value,
          reverse: H = !1
        } = c.value, S = typeof te == "string" ? te.split(",") : te;
        H ? J = J.filter((m) => !S.includes(m[z])) : J = J.filter((m) => S.includes(m[z]));
      } else {
        y.value = c.value;
        const j = await store.actions.getDictDataObj(y.value);
        J = [].concat(j[y.value]);
      }
      if (u.value && (J = u.value(J)), f.value)
        J = J.map((j) => ({
          ...j,
          [_.format.disabled]: f.value(j)
        }));
      else if (i.value) {
        const {
          disabledValues: j,
          disabledType: te = _.format.value,
          reverse: z = !1
        } = i.value, H = typeof j == "string" ? j.split(",") : j;
        z ? J = J.map((S) => {
          const m = JSON.parse(JSON.stringify(S));
          return m[_.format.disabled] = !H.includes(m[te]) || m[_.format.disabled], m;
        }) : J = J.map((S) => {
          const m = JSON.parse(JSON.stringify(S));
          return m[_.format.disabled] = H.includes(m[te]) || m[_.format.disabled], m;
        });
      }
      O.list = J, O.list = J.map((j) => ({
        text: j[_.format.label],
        color: j[_.format.color],
        icon: j[_.format.icon],
        disabled: j[_.format.disabled],
        ...j
      }));
    };
    onMounted(() => {
      a != null && a.value || x();
    });
    const U = ref(null);
    return r({ getVanPopoverRef: () => U.value }), (J, j) => (openBlock(), createBlock(unref(Popover$1), mergeProps({
      ref_key: "VanPopoverRef",
      ref: U,
      actions: O.list
    }, J.$attrs, { onSelect: L }), createSlots({ _: 2 }, [
      renderList(J.$slots, (te, z, H) => ({
        name: z,
        fn: withCtx((S) => [
          renderSlot(J.$slots, z, mergeProps({ key: H }, S))
        ])
      }))
    ]), 1040, ["actions"]));
  }
});
_sfc_main$7.install = function(e, r = "Dict") {
  const s = _sfc_main$7.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$7);
};
const __vite_glob_0_20 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$7
}, Symbol.toStringTag, { value: "Module" })), _sfc_main$6 = /* @__PURE__ */ Object.assign({
  name: "DictRadio"
}, {
  __name: "index",
  props: {
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    radioGroupDirection: {
      type: String,
      validate(e) {
        return ["horizontal", "vertical"].includes(e);
      },
      default: "horizontal"
    },
    data: {
      type: Array
    },
    //格式化数据
    format: {
      type: Object,
      default: () => ({
        label: "label",
        value: "value",
        disabled: "disabled"
      })
    },
    //是否返回键值
    keyValue: {
      type: Boolean,
      default: !1
    },
    dictType: {
      type: [String, Object]
    },
    //请求的码表值
    modelValue: {},
    //接受外部v-model传入的值
    disabledObj: {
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
  },
  emits: ["dictChange", "update:modelValue", "radio-group-change"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = s, l = e, { radioGroupDirection: c, data: i, format: u, keyValue: f, dictType: y, modelValue: O, disabledObj: _, filterDataFun: p, disabledDataFun: N } = toRefs(l);
    let k = ref(""), L = ref("");
    const x = reactive({ list: [] }), U = toRaw(store.state.dictConfig), le = inject(FORM_KEY, null), J = (C) => {
      if (isDef(l[C]))
        return l[C];
      if (le && isDef(le.props[C]))
        return le.props[C];
    }, j = (C) => {
      x.list = JSON.parse(JSON.stringify(C)), x.list.length > 0 && x.list[0][u.value.value] ? x.list = x.list.map((V) => ({
        [U.format.value]: V[u.value.value],
        [U.format.label]: V[u.value.label],
        [U.format.disabled]: V[u.value.disabled],
        ...V
      })) : x.list = x.list.map((V) => ({
        [U.format.value]: V,
        [U.format.label]: V
      }));
    }, te = computed(() => store.state.isGettingAllDictTypes), z = computed(() => store.state.isGettingDictTypes), H = computed(() => x.list.find((C) => C[U.format.value] === k.value)), S = computed(() => H.value ? H.value[U.format.label] : ""), m = computed(() => {
      const C = !!J("disabled"), V = !!J("readonly");
      return !(C || V);
    });
    watch(z, (C) => {
      !C.includes(y.value) && !(i != null && i.value) && P();
    }), watch(te, (C) => {
      !C && !(i != null && i.value) && P();
    }), watch(() => O, (C) => {
      k.value = C.value;
    }, {
      immediate: !0,
      deep: !0
    }), watch(k, (C, V) => {
      C !== V && a("update:modelValue", C);
    }), watch(i, (C) => {
      C && j(C);
    }, {
      immediate: !0
      // 首次执行
    });
    const v = (C) => {
      if (!f.value) {
        a("dictChange", k.value), a("radio-group-change", C);
        return;
      }
      a(
        "dictChange",
        x.list.find((V) => V[U.format.value] === k.value)
      ), a("radio-group-change", C);
    }, P = async () => {
      if (!y.value || i.value && i.value.length >= 0)
        return;
      let C = [];
      if (typeof y.value == "object") {
        L.value = y.value.type;
        const V = await store.actions.getDictDataObj(L.value);
        C = [].concat(V[L.value]);
        const {
          filters: $,
          filterType: A = U.format.value,
          reverse: q = !1
        } = y.value, ne = typeof $ == "string" ? $.split(",") : $;
        q ? C = C.filter((de) => !ne.includes(de[A])) : C = C.filter((de) => ne.includes(de[A]));
      } else {
        L.value = y.value;
        const V = await store.actions.getDictDataObj(L.value);
        C = [].concat(V[L.value]);
      }
      if (p.value && (C = p.value(C)), N.value)
        C = C.map((V) => ({
          ...V,
          [U.format.disabled]: N.value(V)
        }));
      else if (_.value) {
        const {
          disabledValues: V,
          disabledType: $ = U.format.value,
          reverse: A = !1
        } = _.value, q = typeof V == "string" ? V.split(",") : V;
        A ? C = C.map((ne) => {
          const de = JSON.parse(JSON.stringify(ne));
          return de[U.format.disabled] = !q.includes(de[$]) || de[U.format.disabled], de;
        }) : C = C.map((ne) => {
          const de = JSON.parse(JSON.stringify(ne));
          return de[U.format.disabled] = q.includes(de[$]) || de[U.format.disabled], de;
        });
      }
      x.list = C;
    };
    onMounted(() => {
      i != null && i.value || P();
    });
    const G = computed(() => {
      const C = {};
      return Object.entries(t).forEach(([V, $]) => {
        const A = ToKebabCase(V);
        if (!A.startsWith("radio-") && !A.startsWith("on-radio-")) {
          const q = ToCamelCase(A);
          C[q] = $;
        }
      }), C;
    }), Q = computed(() => {
      const C = {};
      return Object.entries(t).forEach(([V, $]) => {
        const A = ToKebabCase(V);
        if (A.startsWith("radio-group-") || A.startsWith("on-radio-group-")) {
          const q = ToCamelCase(A.replace("radio-group-", ""));
          C[q] = $;
        }
      }), C;
    }), I = computed(() => {
      const C = {};
      return Object.entries(t).forEach(([V, $]) => {
        const A = ToKebabCase(V);
        if (A.startsWith("radio-") && !A.startsWith("radio-group-") || A.startsWith("on-radio-") && !A.startsWith("on-radio-group-")) {
          const q = ToCamelCase(A.replace("radio-", ""));
          C[q] = $;
        }
      }), C;
    }), w = computed(() => {
      const C = {};
      return Object.entries(n).forEach(([V, $]) => {
        if (V.startsWith("radio-") && !V.startsWith("radio-group-")) {
          const A = V.replace("radio-", "");
          C[A] = {
            originalName: V,
            slotContent: $
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), C;
    }), M = ref([]), K = () => M.value, E = ref(null), ae = () => E.value, Z = ref(null);
    return r({ getVanRadioRefs: K, getVanFieldRef: ae, getVanRadioGroupRef: () => Z.value }), (C, V) => (openBlock(), createBlock(unref(Field$1), mergeProps({
      ref_key: "VanFieldRef",
      ref: E,
      class: "van-radio-dict van-cell-dict"
    }, G.value, {
      readonly: "",
      disabled: e.disabled,
      required: e.required,
      name: "radio",
      modelValue: S.value,
      "onUpdate:modelValue": V[1] || (V[1] = ($) => S.value = $)
    }), createSlots({
      input: withCtx(() => [
        createVNode(unref(RadioGroup), mergeProps({
          ref_key: "VanRadioGroupRef",
          ref: Z,
          modelValue: unref(k),
          "onUpdate:modelValue": V[0] || (V[0] = ($) => isRef(k) ? k.value = $ : k = $),
          disabled: !m.value
        }, Q.value, {
          onChange: v,
          direction: unref(c)
        }), {
          default: withCtx(() => [
            (openBlock(!0), createElementBlock(Fragment, null, renderList(x.list, ($, A) => (openBlock(), createBlock(unref(Radio$1), mergeProps({
              ref_for: !0,
              ref: (q) => {
                q && (M.value[A] = q);
              }
            }, I.value, {
              disabled: $[unref(U).format.disabled],
              name: $[unref(U).format.value],
              key: $[unref(U).format.value],
              label: $[unref(U).format.value]
            }), createSlots({
              default: withCtx(() => [
                createTextVNode(toDisplayString($[unref(U).format.label]), 1)
              ]),
              _: 2
            }, [
              renderList(w.value, (q, ne, de) => ({
                name: ne,
                fn: withCtx((ee) => [
                  renderSlot(C.$slots, q.originalName, mergeProps({ key: de }, ee))
                ])
              }))
            ]), 1040, ["disabled", "name", "label"]))), 128))
          ]),
          _: 3
        }, 16, ["modelValue", "disabled", "direction"])
      ]),
      _: 2
    }, [
      renderList(C.$slots, ($, A, q) => ({
        name: A,
        fn: withCtx((ne) => [
          A.startsWith("radio-") ? createCommentVNode("", !0) : renderSlot(C.$slots, A, normalizeProps(mergeProps({ key: 0 }, ne)))
        ])
      }))
    ]), 1040, ["disabled", "required", "modelValue"]));
  }
});
_sfc_main$6.install = function(e, r = "Dict") {
  const s = _sfc_main$6.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$6);
};
const __vite_glob_0_21 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$6
}, Symbol.toStringTag, { value: "Module" })), _hoisted_1$2 = ["id"], _sfc_main$5 = /* @__PURE__ */ Object.assign({
  name: "DictSelect",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    showEmpty: {
      type: Boolean,
      default: !0
    },
    emptyImage: {
      type: String,
      default: "default"
    },
    emptyImageSize: {
      type: [Number, String, Array]
    },
    emptyDescription: {
      type: String,
      default: "暂无数据"
    },
    searchEmptyDescription: {
      type: String,
      default: "未匹配到相关数据"
    },
    searchPlaceholder: {
      type: String,
      default: "请输入搜索关键词"
    },
    filterable: {
      type: Boolean,
      default: !1
    },
    // field是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // field是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    pickerCancelButtonText: {
      type: String,
      default: ""
    },
    pickerConfirmButtonText: {
      type: String,
      default: ""
    },
    pickerTitle: {
      type: String,
      default: ""
    },
    popupRound: {
      type: Boolean,
      default: !0
    },
    popupPosition: {
      type: String,
      default: "bottom",
      validator(e) {
        return ["top", "bottom", "left", "right", "center"].includes(e);
      }
    },
    // 展示右边箭头
    showArrow: {
      type: Boolean,
      default: !0
    },
    // 是否展示清理
    clearable: {
      type: Boolean,
      default: !1
    },
    data: {
      type: Array
    },
    //格式化数据
    format: {
      type: Object,
      default: () => ({
        label: "label",
        value: "value",
        disabled: "disabled"
      })
    },
    //是否返回键值
    keyValue: {
      type: Boolean,
      default: !1
    },
    dictType: {
      type: [String, Object]
    },
    //请求的码表值
    modelValue: {},
    //接受外部v-model传入的值
    disabledObj: {
      type: Object
    },
    //过滤函数
    filterDataFun: {
      type: Function
    },
    //禁用函数
    disabledDataFun: {
      type: Function
    },
    defaultVal: {
      type: [String, Number],
      default: null
    },
    // 默认值是否开启 校验 不可编辑时才显示
    openDefaultValJudge: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["dictChange", "update:modelValue", "picker-confirm", "picker-cancel"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = s, l = e, { openDefaultValJudge: c, defaultVal: i, showEmpty: u, emptyImage: f, emptyImageSize: y, emptyDescription: O, searchEmptyDescription: _, searchPlaceholder: p, filterable: N, inheritStyle: k, inheritClass: L, pickerConfirmButtonText: x, pickerTitle: U, popupRound: le, popupPosition: J, showArrow: j, clearable: te, data: z, format: H, keyValue: S, dictType: m, modelValue: v, disabledObj: P, filterDataFun: G, disabledDataFun: Q } = toRefs(l);
    let I = ref([]), w = ref(!1), M = ref(""), K = ref(""), E = ref(!1);
    const ae = ref(""), Z = reactive({ list: [] }), R = toRaw(store.state.dictConfig), C = inject(FORM_KEY, null), V = (F) => {
      if (isDef(l[F]))
        return l[F];
      if (C && isDef(C.props[F]))
        return C.props[F];
    }, $ = (F) => {
      Z.list = JSON.parse(JSON.stringify(F)), Z.list.length > 0 && Z.list[0][H.value.value] ? Z.list = Z.list.map((g) => ({
        [R.format.value]: g[H.value.value],
        [R.format.label]: g[H.value.label],
        disabled: !!g[H.value.disabled],
        ...g
      })) : Z.list = Z.list.map((g) => ({
        [R.format.value]: g,
        [R.format.label]: g
      })), !V("required") && Z.list.length > 0 && Z.list.unshift({
        [R.format.value]: "pleaseSelect",
        [R.format.label]: "请选择"
      });
    }, A = computed(() => store.state.isGettingAllDictTypes), q = computed(() => store.state.isGettingDictTypes), ne = computed(() => Z.list.find((F) => F[R.format.value] === M.value)), de = computed(() => ne.value ? ne.value[R.format.label] : M.value || M.value === 0 ? M.value : ee.value && c.value ? "" : i.value), ee = computed(() => {
      const F = !!V("disabled"), g = !!V("readonly");
      return !(F || g);
    });
    watch(q, (F) => {
      !F.includes(m.value) && !(z != null && z.value) && Fe();
    }), watch(A, (F) => {
      !F && !(z != null && z.value) && Fe();
    }), watch(() => v, (F) => {
      M.value = F.value;
    }, {
      immediate: !0,
      deep: !0
    }), watch(M, (F, g) => {
      F !== g && a("update:modelValue", F);
    }), watch(w, async (F) => {
      F || (ae.value = "", E.value = !0, ke.value.confirm()), await nextTick(), setTimeout(() => {
        I.value = M.value ? [M.value] : [];
      }, 0);
    }), watch(z, (F) => {
      F && $(F);
    }, {
      immediate: !0
      // 首次执行
    });
    const De = () => {
      ee.value && (w.value = !0);
    }, _e = (F) => {
      w.value = !1, a("picker-cancel", F);
    }, Ve = (F) => {
      if (E.value) {
        E.value = !1;
        return;
      }
      const g = F.selectedOptions[0];
      if (!g[R.format.disabled])
        if (M.value = g[R.format.value] === "pleaseSelect" ? "" : g[R.format.value], w.value = !1, !S.value)
          setTimeout(() => {
            a("dictChange", M.value), a("picker-confirm", F);
          }, 0);
        else {
          let B = {
            [R.format.value]: "",
            [R.format.label]: ""
          };
          F[R.format.value] !== "pleaseSelect" && (B = g), setTimeout(() => {
            a("dictChange", B), a("picker-confirm", F);
          }, 0);
        }
    }, Fe = async () => {
      if (!m.value || z.value && z.value.length >= 0)
        return;
      let F = [];
      if (typeof m.value == "object") {
        K.value = m.value.type;
        const g = await store.actions.getDictDataObj(K.value);
        F = [].concat(g[K.value]);
        const {
          filters: B,
          filterType: W = R.format.value,
          reverse: D = !1
        } = m.value, o = typeof B == "string" ? B.split(",") : B;
        D ? F = F.filter((d) => !o.includes(d[W])) : F = F.filter((d) => o.includes(d[W]));
      } else {
        K.value = m.value;
        const g = await store.actions.getDictDataObj(K.value);
        F = [].concat(g[K.value]);
      }
      if (G.value && (F = G.value(F)), Q.value)
        F = F.map((g) => ({
          ...g,
          [R.format.disabled]: Q.value(g)
        }));
      else if (P.value) {
        const {
          disabledValues: g,
          disabledType: B = R.format.value,
          reverse: W = !1
        } = P.value, D = typeof g == "string" ? g.split(",") : g;
        W ? F = F.map((o) => {
          const d = JSON.parse(JSON.stringify(o));
          return d[R.format.disabled] = !D.includes(d[B]) || d[R.format.disabled], d;
        }) : F = F.map((o) => {
          const d = JSON.parse(JSON.stringify(o));
          return d[R.format.disabled] = D.includes(d[B]) || d[R.format.disabled], d;
        });
      }
      Z.list = F, !V("required") && Z.list.length > 0 && Z.list.unshift({
        [R.format.value]: "pleaseSelect",
        [R.format.label]: "请选择"
      });
    };
    onMounted(() => {
      z != null && z.value || Fe();
    });
    const Ce = ref({
      text: R.format.label,
      value: R.format.value
    }), $e = async () => {
      M.value = "", await nextTick(), a("dictChange", M.value);
    }, Oe = computed(() => !N.value || !ae.value ? Z.list : Z.list.filter((F) => F[R.format.label].includes(ae.value))), ue = computed(() => {
      const F = {};
      return Object.entries(n).forEach(([g, B]) => {
        if (g.startsWith("picker-")) {
          const W = g.replace("picker-", "");
          F[W] = {
            originalName: g,
            slotContent: B
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), F;
    }), ve = computed(() => {
      const F = {};
      return Object.entries(n).forEach(([g, B]) => {
        if (g.startsWith("search-")) {
          const W = g.replace("search-", "");
          F[W] = {
            originalName: g,
            slotContent: B
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), F;
    }), ye = computed(() => {
      const F = {};
      return Object.entries(t).forEach(([g, B]) => {
        const W = ToKebabCase(g);
        if (W.startsWith("picker-") || W.startsWith("on-picker-")) {
          const D = ToCamelCase(W.replace("picker-", ""));
          F[D] = B;
        }
      }), F;
    }), ge = computed(() => {
      const F = {};
      return Object.entries(t).forEach(([g, B]) => {
        const W = ToKebabCase(g);
        if (W.startsWith("popup-") || W.startsWith("on-popup-")) {
          const D = ToCamelCase(W.replace("popup-", ""));
          F[D] = B;
        }
      }), F;
    }), ie = computed(() => {
      const F = {};
      return Object.entries(t).forEach(([g, B]) => {
        const W = ToKebabCase(g);
        if (W.startsWith("search-") || W.startsWith("on-search-")) {
          const D = ToCamelCase(W.replace("search-", ""));
          F[D] = B;
        }
      }), F;
    }), ce = computed(() => {
      const F = {};
      return Object.entries(n).forEach(([g, B]) => {
        if (g.startsWith("popup-")) {
          const W = g.replace("popup-", "");
          F[W] = {
            originalName: g,
            slotContent: B
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), F;
    }), he = computed(() => {
      const F = {};
      return Object.entries(t).forEach(([g, B]) => {
        const W = ToKebabCase(g);
        if (!W.startsWith("picker-") && !W.startsWith("on-picker-") && !W.startsWith("popup-") && !W.startsWith("on-popup-")) {
          const D = ToCamelCase(W);
          let o = !1;
          L.value || (W === "class" ? o = !0 : W === "field-class" && (F.class = B, o = !0)), !o && !k.value && (W === "style" ? o = !0 : W === "field-style" && (F.style = B, o = !0)), o || (F[D] = B);
        }
      }), F;
    }), pe = computed(() => {
      const F = {};
      return Object.entries(n).forEach(([g, B]) => {
        if (g.startsWith("empty-")) {
          const W = g.replace("empty-", "");
          F[W] = {
            originalName: g,
            slotContent: B
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), F;
    }), Se = computed(() => {
      const F = t.arrowDirection || t["arrow-direction"];
      return F ? `arrow-${F}` : "arrow";
    }), ke = ref(null), Ae = () => ke.value, Pe = ref(null), xe = () => Pe.value, Ee = ref(null), Ne = () => Ee.value, Re = ref(null);
    return r({ getVanFieldRef: Ne, getVanPopupRef: xe, getVanPickerRef: Ae, getVanSearchRef: () => Re.value }), (F, g) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-select-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", F.$attrs.class]),
      style: normalizeStyle(F.$attrs.style),
      id: F.$attrs.id
    }, [
      createVNode(unref(Field$1), mergeProps({
        ref_key: "VanFieldRef",
        ref: Ee
      }, he.value, {
        readonly: "",
        disabled: e.disabled,
        required: e.required,
        "is-link": ee.value && unref(j),
        modelValue: de.value,
        "onUpdate:modelValue": g[0] || (g[0] = (B) => de.value = B),
        onClick: De
      }), createSlots({ _: 2 }, [
        renderList(F.$slots, (B, W, D) => ({
          name: W,
          fn: withCtx((o) => [
            !W.startsWith("picker-") && !W.startsWith("popup-") ? renderSlot(F.$slots, W, normalizeProps(mergeProps({ key: 0 }, o)), void 0, !0) : createCommentVNode("", !0)
          ])
        })),
        ee.value ? {
          name: "right-icon",
          fn: withCtx(() => [
            unref(M) && unref(te) ? (openBlock(), createBlock(unref(Icon), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: withModifiers($e, ["stop"])
            })) : withDirectives((openBlock(), createBlock(unref(Icon), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: Se.value,
              name: Se.value
            }, null, 8, ["name"])), [
              [vShow, !unref(j)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["disabled", "required", "is-link", "modelValue"]),
      createVNode(unref(Popup), mergeProps({
        ref_key: "VanPopupRef",
        ref: Pe,
        show: unref(w),
        "onUpdate:show": g[3] || (g[3] = (B) => isRef(w) ? w.value = B : w = B)
      }, ge.value, {
        round: unref(le),
        position: unref(J)
      }), createSlots({
        default: withCtx(() => [
          unref(N) ? (openBlock(), createBlock(unref(Search), mergeProps({
            key: 0,
            ref_key: "VanSearchRef",
            ref: Re,
            modelValue: ae.value,
            "onUpdate:modelValue": g[1] || (g[1] = (B) => ae.value = B),
            placeholder: unref(p),
            "label-align": "left"
          }, ie.value), createSlots({ _: 2 }, [
            renderList(ve.value, (B, W, D) => ({
              name: W,
              fn: withCtx((o) => [
                renderSlot(F.$slots, B.originalName, mergeProps({ key: D }, o), void 0, !0)
              ])
            }))
          ]), 1040, ["modelValue", "placeholder"])) : createCommentVNode("", !0),
          createVNode(unref(Picker), mergeProps({
            ref_key: "VanPickerRef",
            ref: ke,
            modelValue: unref(I),
            "onUpdate:modelValue": g[2] || (g[2] = (B) => isRef(I) ? I.value = B : I = B),
            "confirm-button-text": unref(x) || F.$attrs.confirmButtonText || F.$attrs["confirm-button-text"] || "确定",
            "cancel-button-text": e.pickerCancelButtonText || F.$attrs.cancelButtonText || F.$attrs["cancel-button-text"] || "取消",
            title: unref(U) || F.$attrs.title,
            "columns-field-names": Ce.value
          }, ye.value, {
            "show-toolbar": "",
            "value-key": unref(R).format.label,
            columns: Oe.value,
            onCancel: _e,
            onConfirm: Ve
          }), createSlots({ _: 2 }, [
            renderList(ue.value, (B, W, D) => ({
              name: W,
              fn: withCtx((o) => [
                renderSlot(F.$slots, B.originalName, mergeProps({ key: D }, o), void 0, !0)
              ])
            }))
          ]), 1040, ["modelValue", "confirm-button-text", "cancel-button-text", "title", "columns-field-names", "value-key", "columns"]),
          unref(u) ? withDirectives((openBlock(), createBlock(unref(Empty), {
            key: 1,
            class: normalizeClass(["van-select-dict-empty", Z.list.length === 0 ? "" : "search-empty"]),
            image: unref(f),
            "image-size": unref(y),
            description: Z.list.length === 0 ? unref(O) : unref(_)
          }, createSlots({ _: 2 }, [
            renderList(pe.value, (B, W, D) => ({
              name: W,
              fn: withCtx((o) => [
                renderSlot(F.$slots, B.originalName, mergeProps({ key: D }, o), void 0, !0)
              ])
            }))
          ]), 1032, ["class", "image", "image-size", "description"])), [
            [vShow, Oe.value.length === 0]
          ]) : createCommentVNode("", !0)
        ]),
        _: 2
      }, [
        renderList(ce.value, (B, W, D) => ({
          name: W,
          fn: withCtx((o) => [
            renderSlot(F.$slots, B.originalName, mergeProps({ key: D }, o), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ], 14, _hoisted_1$2));
  }
}), dictComponent = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-2cdd491d"]]);
dictComponent.install = function(e, r = "Dict") {
  const s = dictComponent.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent);
};
const __vite_glob_0_22 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent
}, Symbol.toStringTag, { value: "Module" })), _sfc_main$4 = /* @__PURE__ */ Object.assign({
  name: "DictTabs",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    tabTitleClass: {
      type: [Array, Object, String]
    },
    tabTitleStyle: {
      type: [Array, Object, String]
    },
    tabDisabled: {
      type: Boolean,
      default: !1
    },
    // 配置tab属性的对象
    tabObj: {
      type: Object,
      default: () => ({})
    },
    data: {
      type: Array
    },
    //格式化数据
    format: {
      type: Object,
      default: () => ({
        label: "label",
        value: "value",
        disabled: "disabled"
      })
    },
    //是否返回键值
    keyValue: {
      type: Boolean,
      default: !1
    },
    dictType: {
      type: [String, Object]
    },
    //请求的码表值
    disabledObj: {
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
  },
  emits: ["dictChange", "click-tab"],
  setup(e, { expose: r, emit: s }) {
    const t = s, n = e, { tabTitleClass: a, tabTitleStyle: l, tabDisabled: c, tabObj: i, data: u, format: f, keyValue: y, dictType: O, disabledObj: _, filterDataFun: p, disabledDataFun: N } = toRefs(n);
    let k = ref("");
    const L = reactive({ list: [] }), x = toRaw(store.state.dictConfig), U = computed(() => store.state.isGettingAllDictTypes), le = computed(() => store.state.isGettingDictTypes);
    watch(le, (m) => {
      !m.includes(O.value) && !(u != null && u.value) && j();
    }), watch(U, (m) => {
      !m && !(u != null && u.value) && j();
    }), watch(u, async (m) => {
      if (!m)
        return;
      let v = JSON.parse(JSON.stringify(m));
      v.length > 0 && v[0][f.value.value] ? v = v.map((P) => ({
        [x.format.value]: P[f.value.value],
        [x.format.label]: P[f.value.label],
        [x.format.disabled]: P[f.value.disabled],
        ...P
      })) : v = v.map((P) => ({
        [x.format.value]: P,
        [x.format.label]: P
      })), setTimeout(async () => {
        var P;
        L.list = v, await nextTick(), (P = te.value) == null || P.resize();
      }, 300);
    }, {
      immediate: !0
      // 首次执行
    });
    const J = async (m) => {
      if (m.disabled) {
        t("click-tab", m);
        return;
      }
      if (!y.value)
        t("dictChange", m.name);
      else {
        const v = L.list.find((P) => P[x.format.value] === m.name);
        t("dictChange", v);
      }
      t("click-tab", m);
    }, j = async () => {
      if (!O.value || u.value && u.value.length >= 0)
        return;
      let m = [];
      if (typeof O.value == "object") {
        k.value = O.value.type;
        const v = await store.actions.getDictDataObj(k.value);
        m = [].concat(v[k.value]);
        const {
          filters: P,
          filterType: G = x.format.value,
          reverse: Q = !1
        } = O.value, I = typeof P == "string" ? P.split(",") : P;
        Q ? m = m.filter((w) => !I.includes(w[G])) : m = m.filter((w) => I.includes(w[G]));
      } else {
        k.value = O.value;
        const v = await store.actions.getDictDataObj(k.value);
        m = [].concat(v[k.value]);
      }
      if (p.value && (m = p.value(m)), N.value)
        m = m.map((v) => ({
          ...v,
          [x.format.disabled]: N.value(v)
        }));
      else if (_.value) {
        const {
          disabledValues: v,
          disabledType: P = x.format.value,
          reverse: G = !1
        } = _.value, Q = typeof v == "string" ? v.split(",") : v;
        G ? m = m.map((I) => {
          const w = JSON.parse(JSON.stringify(I));
          return w[x.format.disabled] = !Q.includes(w[P]) || w[x.format.disabled], w;
        }) : m = m.map((I) => {
          const w = JSON.parse(JSON.stringify(I));
          return w[x.format.disabled] = Q.includes(w[P]) || w[x.format.disabled], w;
        });
      }
      m = m.map((v) => (i.value[v[x.format.value]] && (v = Object.assign(v, i.value[v[x.format.value]])), v.showZeroBadge = v.showZeroBadge !== !1, {
        ...v
      })), setTimeout(async () => {
        var v;
        L.list = m, await nextTick(), (v = te.value) == null || v.resize();
      }, 0);
    };
    onMounted(() => {
      u != null && u.value || j();
    });
    const te = ref(null), z = () => te.value, H = ref([]);
    return r({ getVanTabsRef: z, getVanTabRefs: () => H.value }), (m, v) => (openBlock(), createBlock(unref(Tabs$1), mergeProps({
      ref_key: "VanTabsRef",
      ref: te
    }, m.$attrs, { onClickTab: J }), createSlots({
      default: withCtx(() => [
        (openBlock(!0), createElementBlock(Fragment, null, renderList(L.list, (P, G) => (openBlock(), createBlock(unref(Tab), {
          ref_for: !0,
          ref: (Q) => {
            Q && (H.value[G] = Q);
          },
          disabled: unref(c) || P[unref(x).format.disabled],
          name: P[unref(x).format.value],
          key: `tab-${G}-${P[unref(x).format.value]}`,
          title: P[unref(x).format.label],
          "title-class": P.titleClass || unref(a),
          "title-style": P.titleStyle || unref(l),
          "show-zero-badge": P.showZeroBadge,
          dot: P.dot,
          badge: P.badge,
          url: P.url,
          to: P.to,
          replace: P.replace
        }, {
          default: withCtx((Q) => [
            renderSlot(m.$slots, "tab-default-" + P[unref(x).format.value], mergeProps({
              key: `tab-default-${G}-${P[unref(x).format.value]}`
            }, Q))
          ]),
          _: 2
        }, 1032, ["disabled", "name", "title", "title-class", "title-style", "show-zero-badge", "dot", "badge", "url", "to", "replace"]))), 128))
      ]),
      _: 2
    }, [
      renderList(m.$slots, (P, G, Q) => ({
        name: G,
        fn: withCtx((I) => [
          G.startsWith("tab-") ? createCommentVNode("", !0) : renderSlot(m.$slots, G, normalizeProps(mergeProps({ key: 0 }, I)))
        ])
      }))
    ]), 1040));
  }
});
_sfc_main$4.install = function(e, r = "Dict") {
  const s = _sfc_main$4.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$4);
};
const __vite_glob_0_23 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$4
}, Symbol.toStringTag, { value: "Module" })), _sfc_main$3 = /* @__PURE__ */ Object.assign({
  name: "DictTag",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    modelValue: {
      type: [String, Number],
      required: !0
    },
    dictType: {
      type: [String]
    },
    //请求的码表值
    judgeTypeFun: {
      type: Function
    },
    type: {
      type: String,
      default: ""
    },
    judgeColorFun: {
      type: Function
    },
    color: {
      type: String,
      default: ""
    },
    judgeDisabledFun: {
      type: Function
    },
    disabled: {
      type: Boolean
    },
    defaultVal: {
      type: [String, Number],
      default: null
    },
    emptyText: {
      type: [String, Number],
      default: "--"
    }
  },
  setup(e, { expose: r }) {
    const s = e, { modelValue: t, dictType: n, judgeTypeFun: a, type: l, judgeColorFun: c, color: i, judgeDisabledFun: u, disabled: f, defaultVal: y, emptyText: O } = toRefs(s), _ = toRaw(store.state.dictConfig), p = computed(() => a.value ? a.value(t.value) : l.value ? l.value : L.value && L.value[_.format.type] ? L.value[_.format.type] : "primary"), N = computed(() => c.value ? c.value(t.value) : i.value ? i.value : L.value && L.value[_.format.color] ? L.value[_.format.color] : ""), k = computed(() => u.value ? u.value(t.value) : L.value && L.value[_.format.disabled] ? L.value[_.format.disabled] : !!f.value);
    let L = ref(null), x = ref(null);
    watchEffect(() => {
      if (!n.value) {
        x.value = t.value;
        return;
      }
      GetItemByCode(t.value, n.value).then((J) => {
        J ? (L.value = J, x.value = J[_.format.label]) : (L.value = null, x.value = String(y.value ?? (t.value === 0 ? 0 : t.value || O.value)));
      });
    });
    const U = ref(null);
    return r({ getVanTagRef: () => U.value }), (J, j) => (openBlock(), createBlock(unref(Tag$1), mergeProps({
      class: "van-tag-dict",
      ref_key: "VanTagRef",
      ref: U,
      type: p.value,
      color: N.value,
      disabled: k.value
    }, J.$attrs), createSlots({
      default: withCtx(() => [
        createTextVNode(toDisplayString(unref(x)), 1)
      ]),
      _: 2
    }, [
      renderList(J.$slots, (te, z, H) => ({
        name: z,
        fn: withCtx((S) => [
          renderSlot(J.$slots, z, mergeProps({ key: H }, S))
        ])
      }))
    ]), 1040, ["type", "color", "disabled"]));
  }
});
_sfc_main$3.install = function(e, r = "Dict") {
  const s = _sfc_main$3.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$3);
};
const __vite_glob_0_24 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$3
}, Symbol.toStringTag, { value: "Module" })), _sfc_main$2 = /* @__PURE__ */ Object.assign({
  name: "DictText",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    underLine: {
      type: Boolean,
      default: !1
    },
    overLine: {
      type: Boolean,
      default: !1
    },
    lineThrough: {
      type: Boolean,
      default: !1
    },
    actionType: {
      type: String,
      default: "submit"
    },
    modelValue: {
      type: [String, Number],
      required: !0
    },
    dictType: {
      type: [String]
    },
    //请求的码表值
    judgeTypeFun: {
      type: Function
    },
    type: {
      type: String,
      default: ""
    },
    judgeColorFun: {
      type: Function
    },
    color: {
      type: String,
      default: ""
    },
    judgeDisabledFun: {
      type: Function
    },
    disabled: {
      type: Boolean
    },
    defaultVal: {
      type: [String, Number],
      default: null
    },
    emptyText: {
      type: [String, Number],
      default: "--"
    }
  },
  emits: ["submit", "reset", "action"],
  setup(e, { expose: r, emit: s }) {
    const t = e, { modelValue: n, dictType: a, judgeTypeFun: l, type: c, judgeColorFun: i, color: u, judgeDisabledFun: f, disabled: y, actionType: O, underLine: _, overLine: p, lineThrough: N, defaultVal: k, emptyText: L } = toRefs(t), x = useAttrs(), U = s, le = toRaw(store.state.dictConfig), J = computed(() => l.value ? l.value(n.value) : c.value ? c.value : z.value && z.value[le.format.type] ? z.value[le.format.type] : "primary"), j = computed(() => i.value ? i.value(n.value) : u.value ? u.value : z.value && z.value[le.format.color] ? z.value[le.format.color] : ""), te = computed(() => f.value ? f.value(n.value) : z.value && z.value[le.format.disabled] ? z.value[le.format.disabled] : !!y.value);
    let z = ref(null), H = ref(null);
    watchEffect(() => {
      if (!a.value) {
        H.value = n.value;
        return;
      }
      GetItemByCode(n.value, a.value).then((G) => {
        G ? (z.value = G, H.value = G[le.format.label]) : (z.value = null, H.value = String(k.value ?? (n.value === 0 ? 0 : n.value || L.value)));
      });
    });
    const S = () => {
      te.value || U(O.value, x);
    }, m = computed(() => {
      const G = {};
      return j.value && (G.color = j.value), G["--after-bg-color"] = j.value || "transparent", G;
    }), v = ref(null);
    return r({ getVanTextRef: () => v.value }), (G, Q) => (openBlock(), createBlock(unref(Tag$1), mergeProps({
      class: { "van-text-dict": !0, underLine: unref(_), overLine: unref(p), "line-through": unref(N) },
      ref_key: "VanTextRef",
      ref: v,
      onClick: S,
      type: J.value,
      style: m.value,
      disabled: te.value
    }, G.$attrs), createSlots({
      default: withCtx(() => [
        createTextVNode(toDisplayString(unref(H)), 1)
      ]),
      _: 2
    }, [
      renderList(G.$slots, (I, w, M) => ({
        name: w,
        fn: withCtx((K) => [
          renderSlot(G.$slots, w, mergeProps({ key: M }, K))
        ])
      }))
    ]), 1040, ["class", "type", "style", "disabled"]));
  }
});
_sfc_main$2.install = function(e, r = "Dict") {
  const s = _sfc_main$2.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main$2);
};
const __vite_glob_0_25 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$2
}, Symbol.toStringTag, { value: "Module" }));
dictComponent$7.install = function(e, r = "Dict") {
  const s = dictComponent$7.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent$7);
};
const __vite_glob_0_26 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent$7
}, Symbol.toStringTag, { value: "Module" }));
dictComponent$4.install = function(e, r = "Dict") {
  const s = dictComponent$4.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, dictComponent$4);
};
const __vite_glob_0_27 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dictComponent$4
}, Symbol.toStringTag, { value: "Module" })), _hoisted_1$1 = {
  key: 0,
  class: "tree-select__parent"
}, _hoisted_2$1 = ["onClick"], _hoisted_3$1 = { class: "label" }, _hoisted_4 = { class: "right-box" }, _hoisted_5 = ["onClick"], _hoisted_6 = ["onClick"], _hoisted_7 = {
  key: 1,
  class: "tree-select__leaf"
}, _sfc_main$1 = {
  __name: "tree-menu",
  props: {
    judgeLeaf: {
      type: Boolean,
      default: !0
    },
    //可以选中的最小层级 小于minLevel的不展示可选图标
    minLevel: {
      type: [Number, String],
      default: 1
    },
    showUnSelectAll: {
      type: Boolean,
      default: !0
    },
    showSelectAll: {
      type: Boolean,
      default: !0
    },
    expanded: {
      type: Boolean,
      default: !0
    },
    selectParent: {
      type: Boolean,
      default: !1
    },
    modelValue: {
      type: Array,
      default: () => []
    },
    treeList: {
      type: Array,
      required: !0,
      default: () => []
    },
    height: {
      type: String,
      default: "100%"
    },
    // 可选：提供一个配置项，用于自定义ID和子节点的字段名
    config: {
      type: Object,
      default: () => ({
        idField: "id",
        valueField: "value",
        childrenField: "children",
        labelField: "label",
        parentIdField: "parentId"
      })
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { expose: r, emit: s }) {
    const t = e, { expanded: n, selectParent: a } = toRefs(t), l = s, c = ref(null), i = () => {
      c.value && c.value.scrollTo({ top: 0, behavior: "auto" });
    }, { idField: u, valueField: f, childrenField: y, labelField: O, parentIdField: _ } = t.config, p = ref([]), N = (H, S = null) => {
      const m = [];
      return H.forEach((v) => {
        const P = v[u], G = v[y] && v[y].length > 0, Q = S ? S.depth + 1 : 1, I = {
          id: P,
          value: v[f],
          label: v[O],
          depth: Q,
          hasChildren: G,
          isExpanded: n.value,
          // 控制展开/收起
          isVisible: S ? S.isExpanded : !0,
          // 控制是否显示
          checked: t.modelValue.includes(v[f]),
          // 由v-model初始化
          indeterminate: !1,
          disabled: v.disabled ?? !1
        };
        if (I[_] = S ? S[u] : null, m.push(I), G) {
          const w = N(v[y], I);
          m.push(...w);
        }
      }), m;
    }, k = (H) => {
      const S = p.value.find((P) => P.id === H);
      if (!S)
        return [];
      const m = [], v = [S];
      for (; v.length > 0; ) {
        const P = v.pop();
        if (m.push(P), P.hasChildren) {
          const G = p.value.filter((Q) => Q.parentId === P.id);
          v.push(...G);
        }
      }
      return m;
    }, L = (H) => p.value.find((S) => S.id === H), x = (H) => p.value.filter((S) => S.parentId === H), U = (H, S) => {
      const m = L(H);
      if (!m)
        return;
      const v = S && m.isExpanded;
      x(H).forEach((G) => {
        G.isVisible = v, G.hasChildren && G.isExpanded && U(G.id, v);
      });
    }, le = (H) => {
      H.hasChildren && (H.isExpanded = !H.isExpanded, U(H.id, H.isVisible));
    }, J = (H) => {
      if (H.disabled)
        return;
      const S = p.value.filter((m) => (a.value ? !0 : !m.hasChildren) && m.checked).map((m) => m.value);
      l("update:modelValue", S), l("change", S);
    }, j = (H, S) => {
      if (H.disabled)
        return;
      S !== void 0 && (H.checked = S), H.hasChildren && k(H.id).filter((G) => G.id !== H.id).forEach((G) => {
        G.disabled || (G.checked = H.checked, G.indeterminate = !1);
      });
      const m = p.value.filter((v) => (a.value ? !0 : !v.hasChildren) && v.checked).map((v) => v.value);
      l("update:modelValue", m), l("change", m);
    }, te = () => {
      if (!t.modelValue || t.modelValue.length === 0)
        return;
      p.value.filter(
        (S) => !S.hasChildren && t.modelValue.includes(S.value)
      ).forEach((S) => {
        z(S);
      });
    }, z = (H) => {
      const S = p.value.find((m) => m.id === H.parentId);
      S && (S.isExpanded || (S.isExpanded = !0, U(S.id, S.isVisible)), z(S));
    };
    return watch(
      () => t.treeList,
      () => {
        p.value = N(t.treeList), te();
      },
      { deep: !0, immediate: !0 }
    ), watch(
      () => t.modelValue,
      (H) => {
        H && (p.value.forEach((S) => {
          S.checked = H.includes(S.value);
        }), te());
      },
      { deep: !0 }
    ), r({
      flatTree: p,
      scrollToTop: i,
      toggleExpand: le,
      findNodeAndDescendants: k
    }), (H, S) => (openBlock(), createElementBlock("div", {
      class: "tree-select",
      style: normalizeStyle({ height: e.height, overflowY: "auto" }),
      ref_key: "treeSelectRef",
      ref: c
    }, [
      (openBlock(!0), createElementBlock(Fragment, null, renderList(p.value, (m) => (openBlock(), createElementBlock("div", {
        key: m.id,
        class: "tree-select__item",
        style: normalizeStyle({ display: m.isVisible ? "flex" : "none" })
      }, [
        m.hasChildren ? (openBlock(), createElementBlock("div", _hoisted_1$1, [
          createElementVNode("div", {
            class: "tree-select__parent-content",
            style: normalizeStyle({ paddingLeft: `${m.depth * 16}px` })
          }, [
            createElementVNode("div", {
              class: "left-box",
              onClick: (v) => le(m)
            }, [
              createVNode(unref(Icon), {
                name: m.isExpanded ? "arrow-down" : "arrow",
                class: "tree-select__arrow"
              }, null, 8, ["name"]),
              createElementVNode("span", _hoisted_3$1, toDisplayString(m.label), 1)
            ], 8, _hoisted_2$1),
            createElementVNode("div", _hoisted_4, [
              e.showUnSelectAll ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: "tag",
                onClick: (v) => j(m, !1)
              }, "全不选", 8, _hoisted_5)) : createCommentVNode("", !0),
              e.showSelectAll ? (openBlock(), createElementBlock("span", {
                key: 1,
                class: "tag select-all",
                onClick: (v) => j(m, !0)
              }, "全选", 8, _hoisted_6)) : createCommentVNode("", !0),
              unref(a) ? (openBlock(), createBlock(unref(Checkbox$1), {
                key: 2,
                modelValue: m.checked,
                "onUpdate:modelValue": (v) => m.checked = v,
                disabled: m.disabled || m.depth < e.minLevel,
                shape: "square",
                onChange: (v) => J(m)
              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"])) : createCommentVNode("", !0)
            ])
          ], 4)
        ])) : (openBlock(), createElementBlock("div", _hoisted_7, [
          createVNode(unref(Checkbox$1), {
            class: "leaf-checkbox",
            modelValue: m.checked,
            "onUpdate:modelValue": (v) => m.checked = v,
            "label-position": "left",
            disabled: m.disabled || e.judgeLeaf && m.depth < e.minLevel,
            shape: "square",
            onChange: (v) => j(m),
            style: normalizeStyle({ paddingLeft: `${m.depth * 16}px` })
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(m.label), 1)
            ]),
            _: 2
          }, 1032, ["modelValue", "onUpdate:modelValue", "disabled", "onChange", "style"])
        ]))
      ], 4))), 128))
    ], 4));
  }
}, TreeMenu = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-e24395f8"]]), _hoisted_1 = ["id"], _hoisted_2 = { class: "van-picker__toolbar" }, _hoisted_3 = { class: "van-ellipsis van-picker__title" }, _sfc_main = /* @__PURE__ */ Object.assign({
  name: "DictTreeSelect",
  inheritAttrs: !1
  // 禁止透传属性自动继承到根元素
}, {
  __name: "index",
  props: {
    expanded: {
      type: Boolean,
      default: !0
    },
    judgeLeaf: {
      type: Boolean,
      default: !0
    },
    //可以选中的最小层级 小于minLevel的不展示可选图标
    minLevel: {
      type: [Number, String],
      default: 1
    },
    showUnSelectAll: {
      type: Boolean,
      default: !0
    },
    showSelectAll: {
      type: Boolean,
      default: !0
    },
    selectParent: {
      type: Boolean,
      default: !1
    },
    height: {
      type: String,
      default: "40vh"
    },
    required: {
      type: Boolean,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    readonly: {
      type: Boolean,
      default: null
    },
    // field是否继承style属性
    inheritStyle: {
      type: Boolean,
      default: !1
    },
    // field是否继承class属性
    inheritClass: {
      type: Boolean,
      default: !1
    },
    popupConfirmButtonText: {
      type: String,
      default: ""
    },
    popupCancelButtonText: {
      type: String,
      default: ""
    },
    popupTitle: {
      type: String,
      default: ""
    },
    popupRound: {
      type: Boolean,
      default: !0
    },
    popupPosition: {
      type: String,
      default: "bottom",
      validator(e) {
        return ["top", "bottom", "left", "right", "center"].includes(e);
      }
    },
    // 展示右边箭头
    showArrow: {
      type: Boolean,
      default: !0
    },
    // 是否展示清理
    clearable: {
      type: Boolean,
      default: !1
    },
    // 删除treeData的叶子节点的children字段
    delChildren: {
      type: Boolean,
      default: !1
    },
    modelValue: {},
    //最大层级
    maxLevel: {
      type: [Number, String]
    },
    // 树形数据
    treeData: {
      type: Array
    },
    spacerIn: {
      type: String,
      default: "/"
    },
    spacerOut: {
      type: String,
      default: ","
    },
    treeSelectFieldNames: {
      type: Object,
      default: () => ({})
    },
    cascaderCancelButtonText: {
      type: String,
      default: ""
    },
    cascaderConfirmButtonText: {
      type: String,
      default: ""
    },
    keyValue: {
      type: Boolean,
      default: !1
    },
    dictType: {
      type: [String, Object]
    },
    //请求的码表值
    disabledObj: {
      type: Object
    },
    //过滤函数
    filterDataFun: {
      type: Function
    },
    //禁用函数
    disabledDataFun: {
      type: Function
    },
    // 内层格式化
    formatFunIn: {
      type: Function
    },
    // 外层格式化
    formatFunOut: {
      type: Function
    },
    defaultVal: {
      type: [String, Number],
      default: null
    },
    // 默认值是否开启 校验 不可编辑时才显示
    openDefaultValJudge: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["dictChange", "update:modelValue", "popup-cancel", "popup-confirm"],
  setup(e, { expose: r, emit: s }) {
    const t = useAttrs(), n = useSlots(), a = toRaw(store.state.dictConfig), l = inject(FORM_KEY, null), c = s, i = e, {
      openDefaultValJudge: u,
      defaultVal: f,
      showUnSelectAll: y,
      showSelectAll: O,
      selectParent: _,
      height: p,
      inheritStyle: N,
      inheritClass: k,
      treeSelectFieldNames: L,
      popupTitle: x,
      popupRound: U,
      popupPosition: le,
      showArrow: J,
      clearable: j,
      formatFunIn: te,
      formatFunOut: z,
      treeData: H,
      spacerIn: S,
      spacerOut: m,
      keyValue: v,
      dictType: P,
      modelValue: G,
      disabledObj: Q,
      filterDataFun: I,
      disabledDataFun: w
    } = toRefs(i), M = ref(""), K = ref(null);
    let E = ref(!1), ae = ref([]), Z = ref(""), R = ref([]);
    const C = reactive({ list: [] }), V = (oe) => {
      if (oe.length === 0) {
        M.value = Fe.value && u.value ? "" : f.value;
        return;
      }
      let F = [];
      return te.value ? oe.forEach((g) => {
        const B = te.value(g, S.value);
        F.push(B);
      }) : oe.forEach((g) => {
        const B = g.map((W) => W[Ce.value.labelField]).join(S.value);
        F.push(B);
      }), z.value ? z.value(F, m.value) : F.join(m.value);
    }, $ = (oe) => {
      if (isDef(i[oe]))
        return i[oe];
      if (l && isDef(l.props[oe]))
        return l.props[oe];
    }, A = (oe) => {
      const F = ye.value;
      if (oe)
        for (let g = 0; g < oe.length; g++)
          if (oe[g][F.children])
            oe[g][F.children].length > 0 ? A(oe[g][F.children]) : delete oe[g][F.children];
          else
            continue;
    }, q = async () => {
      if (!P.value || H.value && H.value.length >= 0)
        return;
      let oe = [];
      if (typeof P.value == "object") {
        Z.value = P.value.type;
        const F = await store.actions.getDictDataObj(Z.value);
        oe = [].concat(F[Z.value]);
        const {
          filters: g,
          filterType: B = ye.value.value,
          reverse: W = !1
        } = P.value, D = typeof g == "string" ? g.split(",") : g;
        W ? oe = oe.filter((o) => !D.includes(o[B])) : oe = oe.filter((o) => D.includes(o[B]));
      } else {
        Z.value = P.value;
        const F = await store.actions.getDictDataObj(Z.value);
        oe = [].concat(F[Z.value]);
      }
      if (I.value && (oe = I.value(oe)), w.value)
        oe = oe.map((F) => ({
          ...F,
          [a.format.disabled]: w.value(F)
        }));
      else if (Q.value) {
        const {
          disabledValues: F,
          disabledType: g = ye.value.value,
          reverse: B = !1
        } = Q.value, W = typeof F == "string" ? F.split(",") : F;
        B ? oe = oe.map((D) => {
          const o = JSON.parse(JSON.stringify(D));
          return o[a.format.disabled] = !W.includes(o[g]) || o[a.format.disabled], o;
        }) : oe = oe.map((D) => {
          const o = JSON.parse(JSON.stringify(D));
          return o[a.format.disabled] = W.includes(o[g]) || o[a.format.disabled], o;
        });
      }
      C.list = oe, $("required") || C.list.unshift({
        [a.treeSetting.valueField]: "null",
        [a.treeSetting.labelField]: "请选择"
      });
    };
    function ne(oe, F) {
      if (F === 0)
        return [];
      function g(B, W) {
        const { [ye.value.children]: D, ...o } = B;
        return W > 1 && Array.isArray(D) && D.length > 0 && (o[ye.value.children] = D.map((d) => g(d, W - 1))), o;
      }
      return oe.map((B) => g(B, F));
    }
    const de = (oe, F) => {
      for (let g = 0; g < oe.length; g++) {
        const B = oe[g];
        B[Ce.value.levelField] === F ? delete B[Ce.value.childrenField] : B[Ce.value.childrenField] && de(B[Ce.value.childrenField], F);
      }
    }, ee = /* @__PURE__ */ new Map(), De = (oe, F) => {
      const g = JSON.stringify({ list: oe, setting: F });
      if (ee.has(g))
        return ee.get(g);
      const B = ListToTree(oe, F);
      return ee.set(g, B), B;
    }, _e = computed(() => store.state.isGettingAllDictTypes), Ve = computed(() => store.state.isGettingDictTypes), Fe = computed(() => {
      const oe = !!$("disabled"), F = !!$("readonly");
      return !(oe || F);
    }), Ce = computed(() => {
      const oe = JSON.parse(JSON.stringify(a.treeSetting)), F = t.fieldNames || t["field-names"] || {}, g = Object.assign(L.value, F), B = {
        valueField: g != null && g.value ? g.value : oe.valueField,
        labelField: g != null && g.text ? g.text : oe.labelField,
        childrenField: g != null && g.children ? g.children : oe.childrenField
      };
      return Object.assign(oe, B);
    }), $e = ref(null), Oe = ref(""), ue = () => JSON.stringify({
      treeData: i.treeData,
      listData: C.list,
      maxLevel: i.maxLevel,
      delChildren: i.delChildren
    }), ve = computed(() => {
      const oe = ue();
      if (oe === Oe.value && $e.value)
        return $e.value;
      let F = [];
      if (i.treeData && i.treeData.length >= 0)
        if (i.maxLevel || i.maxLevel === 0)
          F = ne(i.treeData, +i.maxLevel);
        else if (i.delChildren) {
          const g = JSON.parse(JSON.stringify(i.treeData));
          A(g), F = g;
        } else
          F = i.treeData;
      else {
        const g = C.list.map((D) => ({
          ...D,
          disabled: D[a.format.disabled]
        })), B = De(g, Ce.value), W = JSON.parse(JSON.stringify(B));
        i.maxLevel && W.length > 0 && de(W, +i.maxLevel), F = W || [];
      }
      return Oe.value = oe, $e.value = F, F;
    }), ye = computed(() => {
      const oe = t.fieldNames || t["field-names"] || {}, F = Object.assign(L.value, oe);
      return F.value = F != null && F.value ? F.value : a.treeSetting.valueField, F.text = F != null && F.text ? F.text : a.treeSetting.labelField, F.children = F != null && F.children ? F.children : a.treeSetting.childrenField, F;
    });
    watch(Ve, (oe) => {
      !oe.includes(P.value) && !(H != null && H.value) && q();
    }), watch(_e, (oe) => {
      !oe && !(H != null && H.value) && q();
    }), watch(() => G, (oe) => {
      if (ae.value = oe.value, ve.value.length > 0 && oe.value.length > 0) {
        const F = [];
        oe.value.forEach((g) => {
          const B = GetTreePathByValue(
            g,
            ve.value,
            Ce.value
          );
          F.push(B);
        }), M.value = V(F);
      } else
        M.value = Fe.value && u.value ? "" : f.value;
    }, {
      immediate: !0,
      deep: !0
    }), watch(ae, (oe, F) => {
      oe !== F && c("update:modelValue", oe);
    }), watch(E, async (oe) => {
      oe ? (R.value = ae.value, await nextTick(), K.value && K.value.scrollToTop()) : R.value = [];
    }), watch(ve, async (oe) => {
      if (G.value.length === 0 || oe.length === 0)
        return;
      const F = [];
      G.value.forEach((g) => {
        const B = GetTreePathByValue(
          g,
          ve.value,
          Ce.value
        );
        F.push(B);
      }), M.value = V(F);
    }, {
      immediate: !0,
      deep: !0
    });
    const ge = () => {
      Fe.value && (E.value = !0);
    }, ie = (oe) => {
      if (ae.value = oe, E.value = !1, !v.value)
        setTimeout(() => {
          c("dictChange", ae.value), c("popup-confirm", oe);
        }, 0);
      else {
        const F = [];
        oe.forEach((g) => {
          const B = GetTreePathByValue(
            g,
            ve.value,
            Ce.value
          );
          F.push(B);
        }), setTimeout(() => {
          c("dictChange", F), c("popup-confirm", oe);
        }, 0);
      }
    }, ce = () => {
      E.value = !1, c("popup-cancel", ae);
    }, he = async () => {
      ae.value = [], await nextTick(), c("dictChange", "");
    }, pe = computed(() => {
      const oe = t.arrowDirection || t["arrow-direction"];
      return oe ? `arrow-${oe}` : "arrow";
    });
    onMounted(() => {
      H != null && H.value || q();
    });
    const Se = computed(() => {
      const oe = {};
      return Object.entries(t).forEach(([F, g]) => {
        const B = ToKebabCase(F);
        if (!B.startsWith("cascader-") && !B.startsWith("on-cascader-") && !B.startsWith("popup-") && !B.startsWith("on-popup-")) {
          const W = ToCamelCase(B);
          let D = !1;
          k.value || (B === "class" ? D = !0 : B === "field-class" && (oe.class = g, D = !0)), !D && !N.value && (B === "style" ? D = !0 : B === "field-style" && (oe.style = g, D = !0)), D || (oe[W] = g);
        }
      }), oe;
    }), ke = computed(() => {
      const oe = {};
      return Object.entries(t).forEach(([F, g]) => {
        const B = ToKebabCase(F);
        if (B.startsWith("popup-") || B.startsWith("on-popup-")) {
          const W = ToCamelCase(B.replace("popup-", ""));
          oe[W] = g;
        }
      }), oe;
    }), Ae = computed(() => {
      const oe = {};
      return Object.entries(n).forEach(([F, g]) => {
        if (F.startsWith("popup-")) {
          const B = F.replace("popup-", "");
          oe[B] = {
            originalName: F,
            slotContent: g
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), oe;
    }), Pe = ref(null), xe = () => Pe.value, Ee = ref(null);
    return r({ getVanFieldRef: xe, getVanPopupRef: () => Ee.value, getTreeMenuRef: () => K.value }), (oe, F) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["van-tree-select-dict van-cell-dict van-cell vue3-vant4-dict-pd-0", oe.$attrs.class]),
      style: normalizeStyle(oe.$attrs.style),
      id: oe.$attrs.id
    }, [
      createVNode(unref(Field$1), mergeProps({
        ref_key: "VanFieldRef",
        ref: Pe
      }, Se.value, {
        readonly: "",
        disabled: e.disabled,
        required: e.required,
        modelValue: M.value,
        "onUpdate:modelValue": F[0] || (F[0] = (g) => M.value = g),
        "is-link": Fe.value && unref(J),
        onClick: ge
      }), createSlots({ _: 2 }, [
        renderList(oe.$slots, (g, B, W) => ({
          name: B,
          fn: withCtx((D) => [
            !B.startsWith("cascader-") && !B.startsWith("popup-") ? renderSlot(oe.$slots, B, normalizeProps(mergeProps({ key: 0 }, D))) : createCommentVNode("", !0)
          ])
        })),
        Fe.value ? {
          name: "right-icon",
          fn: withCtx(() => [
            unref(ae) && unref(ae).length > 0 && unref(j) ? (openBlock(), createBlock(unref(Icon), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: withModifiers(he, ["stop"])
            })) : withDirectives((openBlock(), createBlock(unref(Icon), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: pe.value,
              name: pe.value
            }, null, 8, ["name"])), [
              [vShow, !unref(J)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["disabled", "required", "modelValue", "is-link"]),
      createVNode(unref(Popup), mergeProps({
        ref_key: "VanPopupRef",
        ref: Ee,
        show: unref(E),
        "onUpdate:show": F[3] || (F[3] = (g) => isRef(E) ? E.value = g : E = g)
      }, ke.value, {
        round: unref(U),
        position: unref(le)
      }), createSlots({
        default: withCtx(() => [
          createElementVNode("div", _hoisted_2, [
            createElementVNode("button", {
              type: "button",
              class: "van-picker__cancel",
              onClick: ce
            }, toDisplayString(e.popupCancelButtonText || oe.$attrs.cancelButtonText || oe.$attrs["cancel-button-text"] || "取消"), 1),
            createElementVNode("div", _hoisted_3, toDisplayString(unref(x) || oe.$attrs.title), 1),
            createElementVNode("button", {
              type: "button",
              class: "van-picker__confirm",
              onClick: F[1] || (F[1] = (g) => ie(unref(R)))
            }, toDisplayString(e.popupConfirmButtonText || oe.$attrs.confirmButtonText || oe.$attrs["confirm-button-text"] || "确定"), 1)
          ]),
          createVNode(TreeMenu, {
            ref_key: "TreeMenuRef",
            ref: K,
            modelValue: unref(R),
            "onUpdate:modelValue": F[2] || (F[2] = (g) => isRef(R) ? R.value = g : R = g),
            selectParent: unref(_),
            showUnSelectAll: unref(y),
            showSelectAll: unref(O),
            treeList: ve.value,
            config: Ce.value,
            height: unref(p),
            minLevel: e.minLevel,
            judgeLeaf: e.judgeLeaf,
            expanded: e.expanded
          }, null, 8, ["modelValue", "selectParent", "showUnSelectAll", "showSelectAll", "treeList", "config", "height", "minLevel", "judgeLeaf", "expanded"])
        ]),
        _: 2
      }, [
        renderList(Ae.value, (g, B, W) => ({
          name: B,
          fn: withCtx((D) => [
            renderSlot(oe.$slots, g.originalName, mergeProps({ key: W }, D))
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ], 14, _hoisted_1));
  }
});
_sfc_main.install = function(e, r = "Dict") {
  const s = _sfc_main.name.slice(4), t = getVantStyles(s);
  for (let a = 0; a < t.length; a++)
    store.mutations.ADD_NEED_IMPORT_STYLES(t[a]);
  const n = r + s;
  e.component(n, _sfc_main);
};
const __vite_glob_0_28 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main
}, Symbol.toStringTag, { value: "Module" })), modules = /* @__PURE__ */ Object.assign({
  "./dynamic-components/index.js": __vite_glob_0_0,
  "./render-slot/index.js": __vite_glob_0_1,
  "./van-action-sheet-dict/index.js": __vite_glob_0_2,
  "./van-button-dict/index.js": __vite_glob_0_3,
  "./van-buttons-dict/index.js": __vite_glob_0_4,
  "./van-calendar-dict/index.js": __vite_glob_0_5,
  "./van-cascader-dict/index.js": __vite_glob_0_6,
  "./van-cell-dict/index.js": __vite_glob_0_7,
  "./van-cells-dict/index.js": __vite_glob_0_8,
  "./van-checkbox-dict/index.js": __vite_glob_0_9,
  "./van-date-dict/index.js": __vite_glob_0_10,
  "./van-date-picker-dict/index.js": __vite_glob_0_11,
  "./van-date-range-dict/index.js": __vite_glob_0_12,
  "./van-datetime-dict/index.js": __vite_glob_0_13,
  "./van-datetime-range-dict/index.js": __vite_glob_0_14,
  "./van-dropdown-item-dict/index.js": __vite_glob_0_15,
  "./van-dropdown-menu/index.js": __vite_glob_0_16,
  "./van-field-dict/index.js": __vite_glob_0_17,
  "./van-list-dict/index.js": __vite_glob_0_18,
  "./van-multiple-select-dict/index.js": __vite_glob_0_19,
  "./van-popover-dict/index.js": __vite_glob_0_20,
  "./van-radio-dict/index.js": __vite_glob_0_21,
  "./van-select-dict/index.js": __vite_glob_0_22,
  "./van-tabs-dict/index.js": __vite_glob_0_23,
  "./van-tag-dict/index.js": __vite_glob_0_24,
  "./van-text-dict/index.js": __vite_glob_0_25,
  "./van-time-dict/index.js": __vite_glob_0_26,
  "./van-time-range-dict/index.js": __vite_glob_0_27,
  "./van-tree-select/index.js": __vite_glob_0_28
});
let components = [];
Object.keys(modules).forEach((e) => {
  components.push(modules[e].default);
});
const GetLabelByCodeFilter = (e, r, s) => {
  const { format: t } = store.state.dictConfig, n = store.state.dictCodes;
  let a = [];
  if (!n || !n[r])
    store.actions.getDictDataObj(r).then((l) => {
      if (a = l[r], !a)
        return;
      const c = a.find((i) => i[t.value] === e);
      return c ? c[t.label] : s ?? "";
    });
  else {
    a = n[r];
    const l = a.find((c) => c[t.value] === e);
    return l ? l[t.label] : s ?? "";
  }
}, GetLabelByCodesFilter = (e, r, s) => {
  const t = {
    defaultVal: "",
    formatFun: (i, u) => i.map((f) => f[u.label]).join(","),
    spacer: ","
  };
  Object.assign(t, s);
  let n = [];
  Array.isArray(e) ? n = e : typeof e == "string" && (n = e.split(t.spacer));
  const { format: a } = store.state.dictConfig, l = store.state.dictCodes;
  let c = [];
  if (!l || !l[r])
    store.actions.getDictDataObj(r).then((i) => {
      if (c = i[r], !c)
        return;
      const u = GetLabelByCodesDothings(
        n,
        c,
        a,
        t.defaultVal
      );
      return u && u.length > 0 ? t.formatFun(u, a) : t.defaultVal;
    });
  else {
    c = l[r];
    const i = GetLabelByCodesDothings(
      n,
      c,
      a,
      t.defaultVal
    );
    return i && i.length > 0 ? t.formatFun(i, a) : t.defaultVal;
  }
}, GetCodeByLabelFilter = (e, r, s) => {
  const { format: t } = store.state.dictConfig, n = store.state.dictCodes;
  let a = [];
  if (!n || !n[r])
    store.actions.getDictDataObj(r).then((l) => {
      if (a = l[r], !a)
        return;
      const c = a.find((i) => i[t.label] === e);
      return c ? c[t.value] : s ?? "";
    });
  else {
    a = n[r];
    const l = a.find((c) => c[t.label] === e);
    return l ? l[t.value] : s ?? "";
  }
}, GetCodeByLabelsFilter = (e, r, s) => {
  const t = {
    defaultVal: "",
    formatFun: (i, u) => i.map((f) => f[u.value]).join(","),
    spacer: ","
  };
  Object.assign(t, s);
  let n = [];
  Array.isArray(e) ? n = e : typeof e == "string" && (n = e.split(t.spacer));
  const { format: a } = store.state.dictConfig, l = store.state.dictCodes;
  let c = [];
  if (!l || !l[r])
    store.actions.getDictDataObj(r).then((i) => {
      if (c = i[r], !c)
        return;
      const u = GetCodeByLabelsDothings(
        n,
        c,
        a,
        t.defaultVal
      );
      return u && u.length > 0 ? t.formatFun(u, a) : t.defaultVal;
    });
  else {
    c = l[r];
    const i = GetCodeByLabelsDothings(
      n,
      c,
      a,
      t.defaultVal
    );
    return i && i.length > 0 ? t.formatFun(i, a) : t.defaultVal;
  }
}, GetTreeLabelByCodeFilter = (e, r, s) => {
  const t = {
    defaultVal: "",
    formatFun: (i, u) => i.map((f) => f[u.labelField]).join("/"),
    treeSetting: {}
  };
  Object.assign(t, s);
  const { treeSetting: n } = store.state.dictConfig, a = Object.assign(n, t.treeSetting), l = store.state.dictCodes;
  let c = [];
  if (!l || !l[r])
    store.actions.getDictDataObj(r).then((i) => {
      if (c = i[r], !c)
        return new Error(`不存在类型为：${r} 的字典字段，请确认后再填写`);
      const u = c.find((f) => f[a.valueField] === e);
      return u ? t.formatFun(
        GetTreeItemByCode(
          u[a.idField],
          c,
          a
        ),
        a
      ) : t.defaultVal;
    });
  else {
    c = l[r];
    const i = c.find((u) => u[a.valueField] === e);
    return i ? t.formatFun(
      GetTreeItemByCode(
        i[a.idField],
        c,
        a
      ),
      a
    ) : t.defaultVal;
  }
}, GetTreeLabelByCodesFilter = (e, r, s) => {
  const t = {
    defaultVal: "",
    formatFunIn: (u, f) => u.map((y) => y[f.labelField]).join("/"),
    treeSetting: {},
    formatFunOut: (u) => u.join(","),
    spacer: ","
  };
  Object.assign(t, s);
  let n = [];
  Array.isArray(e) ? n = e : typeof e == "string" && (n = e.split(t.spacer));
  const { treeSetting: a } = store.state.dictConfig, l = Object.assign(a, t.treeSetting), c = store.state.dictCodes;
  let i = [];
  if (!c || !c[r])
    store.actions.getDictDataObj(r).then((u) => {
      if (i = u[r], !i)
        return new Error(`不存在类型为：${r} 的字典字段，请确认后再填写`);
      const f = GetTreeLabelByCodesDothings(
        n,
        i,
        t.defaultVal,
        t.formatFunIn,
        l
      );
      return f && f.length > 0 ? t.formatFunOut(f) : t.defaultVal;
    });
  else {
    i = c[r];
    const u = GetTreeLabelByCodesDothings(
      n,
      i,
      t.defaultVal,
      t.formatFunIn,
      l
    );
    return u && u.length > 0 ? t.formatFunOut(u) : t.defaultVal;
  }
}, GetTreeCodeByLabelFilter = (e, r, s) => {
  const t = {
    defaultVal: "",
    formatFun: (i, u) => i.map((f) => f[u.valueField]).join("/"),
    treeSetting: {}
  };
  Object.assign(t, s);
  const { treeSetting: n } = store.state.dictConfig, a = Object.assign(n, t.treeSetting), l = store.state.dictCodes;
  let c = [];
  if (!l || !l[r])
    store.actions.getDictDataObj(r).then((i) => {
      if (c = i[r], !c)
        return new Error(`不存在类型为：${r} 的字典字段，请确认后再填写`);
      const u = c.find((f) => f[a.labelField] === e);
      return u ? t.formatFun(
        GetTreeItemByLabel(
          u[a.labelField],
          c,
          a
        ),
        a
      ) : t.defaultVal;
    });
  else {
    c = l[r];
    const i = c.find((u) => u[a.labelField] === e);
    return i ? t.formatFun(
      GetTreeItemByLabel(
        i[a.labelField],
        c,
        a
      ),
      a
    ) : t.defaultVal;
  }
}, GetTreeCodeByLabelsFilter = (e, r, s) => {
  const t = {
    defaultVal: "",
    formatFunIn: (u, f) => u.map((y) => y[f.valueField]).join("/"),
    treeSetting: {},
    formatFunOut: (u) => u.join(","),
    spacer: ","
  };
  Object.assign(t, s);
  let n = [];
  Array.isArray(e) ? n = e : typeof e == "string" && (n = e.split(t.spacer));
  const { treeSetting: a } = store.state.dictConfig, l = Object.assign(a, t.treeSetting), c = store.state.dictCodes;
  let i = [];
  if (!c || !c[r])
    store.actions.getDictDataObj(r).then((u) => {
      if (i = u[r], !i)
        return new Error(`不存在类型为：${r} 的字典字段，请确认后再填写`);
      const f = GetTreeCodeByLabelsDothings(
        n,
        i,
        t.defaultVal,
        t.formatFunIn,
        l
      );
      return f && f.length > 0 ? t.formatFunOut(f) : t.defaultVal;
    });
  else {
    i = c[r];
    const u = GetTreeCodeByLabelsDothings(
      n,
      i,
      t.defaultVal,
      t.formatFunIn,
      l
    );
    return u && u.length > 0 ? t.formatFunOut(u) : t.defaultVal;
  }
}, getDictConfig = GetDictConfig, getDictConfigByKey = GetDictConfigByKey, getDictData = GetDictData, getDictDataByKey = GetDictDataByKey, toKebabCase = ToKebabCase, toCamelCase = ToCamelCase, getValidator = GetValidator, getValidatorByKey = GetValidatorByKey, generateUUID = GenerateUUID, getLabelByCode = GetLabelByCode, getLabelByCodes = GetLabelByCodes, getCodeByLabel = GetCodeByLabel, getCodeByLabels = GetCodeByLabels, getDictObjByDictTypes = GetDictObjByDictTypes, getItemByCode = GetItemByCode, getLabelByCodeFilter = GetLabelByCodeFilter, getLabelByCodesFilter = GetLabelByCodesFilter, getCodeByLabelFilter = GetCodeByLabelFilter, getCodeByLabelsFilter = GetCodeByLabelsFilter, dictResolver = DictResolver, mask = Mask, maskAddress = MaskAddress, maskIdCard = MaskIdCard, maskName = MaskName, maskPhone = MaskPhone, maskEmail = MaskEmail, desensitization = Desensitization, formatDate = FormatDate, isDate = IsDate, listToTree = ListToTree, treeToList = TreeToList, getTreeItemByCode = GetTreeItemByCode, getTreeItemByLabel = GetTreeItemByLabel, getTreePathByValue = GetTreePathByValue, getTreeLabelByCode = GetTreeLabelByCode, getTreeCodeByLabel = GetTreeCodeByLabel, getTreeLabelByCodes = GetTreeLabelByCodes, getTreeCodeByLabels = GetTreeCodeByLabels, getTreeLabelByCodeFilter = GetTreeLabelByCodeFilter, getTreeCodeByLabelFilter = GetTreeCodeByLabelFilter, getTreeLabelByCodesFilter = GetTreeLabelByCodesFilter, getTreeCodeByLabelsFilter = GetTreeCodeByLabelsFilter;
let loginWatcher = null, styleWatcher = null;
async function getDictCodeReq(e) {
  var c;
  const r = e.storage.getItem(e.dictDataKey) || "{}", s = JSON.parse(r), t = e.usuallyGetDictTypes ? e.usuallyGetDictTypes.split(",") : [], n = Object.keys(e.localDictCodes), a = t.filter((i) => n.includes(i) ? (console.warn(`注意：usuallyGetDictTypes配置与本地字典配置的字典类型${i}冲突`), !1) : !0);
  let l = [];
  if (e.usuallyGetDictTypesByApi)
    l = a;
  else if (a.length > 0)
    for (let i = 0; i < a.length; i++)
      s[a[i]] || l.push(a[i]);
  if (r === "{}" || e.isGetAll || l.length > 0) {
    let i, u;
    if (e.isGetAll)
      u = "", store.mutations.SETTING_ISGETTING_ALL_DICT_TYPES(!0), i = await e.getDictCodeApi(
        e.formatterRequest(e.query)
      ), store.mutations.SETTING_ISGETTING_ALL_DICT_TYPES(!1);
    else if (l.length > 0) {
      const p = l.join(",");
      store.mutations.ADD_IS_GETTING_DICT_TYPES(p), i = await e.getDictCodeApi(
        e.formatterRequest(e.query, p)
      ), store.mutations.REMOVE_IS_GETTING_DICT_TYPES(p);
    }
    const f = e.formatterDictList(i, u), y = e.formatterDictVersion(i);
    e.storage.setItem(e.versionKey, y);
    const O = Object.assign(store.state.dictCodes, f), _ = formatDictData(O, e.filterDataFun, e.disabledDataFun, (c = e == null ? void 0 : e.format) == null ? void 0 : c.disabled);
    store.mutations.SET_DICT_CODES(_), e.storage.setItem(e.dictDataKey, JSON.stringify(_));
  }
}
const DynamicComponents = dictComponent$b, RenderSlot = _sfc_main$u, List = dictComponent$2, Popover = _sfc_main$7, ActionSheet = _sfc_main$s, Cell = _sfc_main$n, Cells = dictComponent$8, Button = _sfc_main$r, Buttons = dictComponent$a, Calendar = _sfc_main$p, Cascader = dictComponent$9, Checkbox = _sfc_main$l, Date$1 = DictDate, DatePicker = _sfc_main$d, DateRange = dictComponent$5, Datetime = dictComponent$6, DatetimeRange = _sfc_main$e, DropdownItem = _sfc_main$c, Field = dictComponent$3, MultipleSelect = dictComponent$1, Radio = _sfc_main$6, Select = dictComponent, Tabs = _sfc_main$4, Tag = _sfc_main$3, Time = dictComponent$7, TimeRange = dictComponent$4;
let vue3Vant4Dict = {
  DynamicComponents,
  RenderSlot,
  List,
  Popover,
  ActionSheet,
  Cell,
  Cells,
  Button,
  Buttons,
  Calendar,
  Cascader,
  Checkbox,
  Date: Date$1,
  DatePicker,
  DateRange,
  Datetime,
  DatetimeRange,
  DropdownItem,
  Field,
  MultipleSelect,
  Radio,
  Select,
  Tabs,
  Tag,
  Time,
  TimeRange,
  async install(e, r) {
    var f, y;
    const s = {
      mask: {},
      // 自定义脱敏方法配置
      formatDate: null,
      // 自定义日期格式化配置 
      validator: validatorMap,
      // 自定义校验方法配置
      // 动态组件的相关渲染配置
      dynamicComponentsConfig: {
        disabledNoPlaceholder: !0,
        // 禁用状态是否不显示 placeholder，默认true
        readonlyNoPlaceholder: !0,
        // 只读状态是否不显示 placeholder，默认true
        isAutoSetPlaceholder: !0,
        // 是否自动设置 placeholder，默认true
        isShowLabelPlaceholder: !1,
        // 禁用状态是否显示 label placeholder，默认false
        isShowLabelColon: !1,
        // 标签后是否显示冒号，默认false
        isScrollToFormError: !0,
        // 校验失败时是否自动滚动到错误位置，默认false
        showRuleType: "compare",
        // 显示规则校验类型
        validatorRuleType: "compare",
        props: {
          clearable: !0
        }
        // 默认属性
      },
      autoRegisterComponent: !1,
      // 是否自动引入组件
      componentsPreFix: "Dict",
      // 组件名前缀 autoRegisterComponent为false时 此配置无效
      getLoginStatusFunc: () => !0,
      loginStatusChangeFunc: null,
      //组件过滤数据 配置
      filterDataFun: (O) => O,
      //组件禁用数据 配置
      disabledDataFun: (O) => !1,
      //配置数组数据转化成树形数据
      treeSetting: {
        idField: "id",
        //唯一标识字段名
        parentIdField: "parentId",
        //父节点唯一标识字段名
        childrenField: "children",
        //子节点标识字段名
        firstId: "0",
        // 根节点值
        valueField: "",
        // value字典名
        valueArrField: "valueArr",
        labelField: "",
        //label字段名
        labelArrField: "labelArr",
        //给对象新增的中文数组字段名
        idArrField: "idArr",
        //给对象新增的id数组字段名
        levelField: "level",
        //给对象新增的层级字段名
        level: 0,
        // 给第一级展示的层级
        leafField: "leaf"
        //叶子节点标识字段名
      },
      query: "dictType",
      versionKey: "vue3Vant4DictVersion",
      dictDataKey: "vue3Vant4DictData",
      format: {
        value: "value",
        label: "label",
        disabled: "disabled",
        type: "type",
        color: "color",
        icon: "icon"
      },
      formatterRequest: (O, _) => _ ? { [O]: _ } : { [O]: "" },
      formatterDictList: (O, _) => !O || !O.dictData ? {} : O.dictData,
      formatterDictVersion: (O) => !O || !O.version ? "unknow" : O.version,
      version: "unknow",
      storage: localStorage,
      usuallyGetDictTypes: "",
      usuallyGetDictTypesByApi: !1,
      isGetAll: !1,
      localDictCodes: {}
      //本地数据
    };
    r.format = Object.assign(s.format, r.format), r.treeSetting = Object.assign(
      s.treeSetting,
      r.treeSetting
    ), r.treeSetting.labelField = r.treeSetting.labelField || r.format.label, r.treeSetting.valueField = r.treeSetting.valueField || r.format.value, r.treeSetting.levelField = 0, r.validator = Object.assign(s.validator, r.validator || {}), r.dynamicComponentsConfig ? r.dynamicComponentsConfig.props ? (r.dynamicComponentsConfig.props = Object.assign(s.dynamicComponentsConfig.props, r.dynamicComponentsConfig.props || {}), r.dynamicComponentsConfig = Object.assign(
      s.dynamicComponentsConfig,
      r.dynamicComponentsConfig || {}
    )) : r.dynamicComponentsConfig.props = s.dynamicComponentsConfig.props : r.dynamicComponentsConfig = s.dynamicComponentsConfig;
    const t = Object.assign(s, r);
    store.mutations.SET_DICT_SETTING(t);
    const n = JSON.parse(t.storage.getItem(t.dictDataKey)) || {};
    let a = JSON.parse(JSON.stringify(t.localDictCodes));
    a = Object.assign(n, a);
    const l = formatDictData(a, t.filterDataFun, t.disabledDataFun, (f = t == null ? void 0 : t.format) == null ? void 0 : f.disabled);
    t.storage.setItem(t.dictDataKey, JSON.stringify(l)), store.mutations.SET_DICT_CODES(l);
    const c = t.storage.getItem(t.versionKey);
    if (t.version !== c) {
      t.storage.removeItem(t.dictDataKey), t.storage.setItem(t.versionKey, t.version);
      const O = JSON.parse(JSON.stringify(t.localDictCodes)), _ = formatDictData(O, t.filterDataFun, t.disabledDataFun, (y = t == null ? void 0 : t.format) == null ? void 0 : y.disabled);
      t.storage.setItem(t.dictDataKey, JSON.stringify(_)), store.mutations.SET_DICT_CODES(_);
    }
    t.getLoginStatusFunc() && (t.isGetAll || t.usuallyGetDictTypes) && getDictCodeReq(t), t.autoRegisterComponent && components.forEach((O) => {
      const _ = O.name.slice(4), p = getVantStyles(_);
      for (let k = 0; k < p.length; k++)
        store.mutations.ADD_NEED_IMPORT_STYLES(p[k]);
      const N = t.componentsPreFix + _;
      e.component(N, O);
    });
    const i = reactive({
      hadLogin: computed(() => store.state.dictConfig.getLoginStatusFunc())
    });
    (() => {
      loginWatcher && (loginWatcher(), loginWatcher = null), styleWatcher && (styleWatcher(), styleWatcher = null), loginWatcher = watch(
        () => i.hadLogin,
        (O) => {
          t.loginStatusChangeFunc && t.loginStatusChangeFunc(O), O && (t.isGetAll || t.usuallyGetDictTypes) && getDictCodeReq(t);
        },
        { immediate: !1 }
      ), styleWatcher = watch(
        () => store.state.needImportStyles,
        (O) => {
          console.log("请手动复制以下样式并引入项目：");
          const p = sortVantStylesByPriority(O).map((N) => `import "${N}"`).join(`
`);
          console.log(p);
        },
        { immediate: t.autoRegisterComponent, deep: !0 }
      );
    })();
  }
};
export {
  ActionSheet,
  Button,
  Buttons,
  Calendar,
  Cascader,
  Cell,
  Cells,
  Checkbox,
  Date$1 as Date,
  DatePicker,
  DateRange,
  Datetime,
  DatetimeRange,
  DropdownItem,
  DynamicComponents,
  Field,
  List,
  MultipleSelect,
  Popover,
  Radio,
  RenderSlot,
  Select,
  Tabs,
  Tag,
  Time,
  TimeRange,
  vue3Vant4Dict as default,
  desensitization,
  dictResolver,
  formatDate,
  generateUUID,
  getCodeByLabel,
  getCodeByLabelFilter,
  getCodeByLabels,
  getCodeByLabelsFilter,
  getDictConfig,
  getDictConfigByKey,
  getDictData,
  getDictDataByKey,
  getDictObjByDictTypes,
  getItemByCode,
  getLabelByCode,
  getLabelByCodeFilter,
  getLabelByCodes,
  getLabelByCodesFilter,
  getTreeCodeByLabel,
  getTreeCodeByLabelFilter,
  getTreeCodeByLabels,
  getTreeCodeByLabelsFilter,
  getTreeItemByCode,
  getTreeItemByLabel,
  getTreeLabelByCode,
  getTreeLabelByCodeFilter,
  getTreeLabelByCodes,
  getTreeLabelByCodesFilter,
  getTreePathByValue,
  getValidator,
  getValidatorByKey,
  isDate,
  listToTree,
  mask,
  maskAddress,
  maskEmail,
  maskIdCard,
  maskName,
  maskPhone,
  toCamelCase,
  toKebabCase,
  treeToList
};
