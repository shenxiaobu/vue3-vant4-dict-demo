import { reactive as st, useAttrs as Qe, useSlots as et, toRefs as Be, toRaw as lt, ref as k, computed as _, watch as ce, onMounted as ot, openBlock as fe, createElementBlock as we, createVNode as Ve, unref as p, mergeProps as G, createSlots as be, renderList as ve, withCtx as H, renderSlot as ge, createCommentVNode as ke, watchEffect as ua, createBlock as Ce, inject as ya, getCurrentInstance as Da, onUnmounted as Sa, nextTick as Ae, isRef as ct, withModifiers as Ke, withDirectives as tt, vShow as at, normalizeProps as He, createElementVNode as Ge, toDisplayString as xe, Fragment as Ct, createTextVNode as Ht, guardReactiveProps as Ta } from "vue";
import { Cell as Qt, ActionSheet as Va, Button as Ca, Field as Xe, Icon as Je, Calendar as _a, showToast as Oa, Popup as mt, Cascader as Fa, CheckboxGroup as ca, Checkbox as da, DatePicker as zt, TimePicker as qt, PickerGroup as Xt, DropdownItem as ka, PullRefresh as wa, List as aa, Empty as na, CellGroup as ja, Popover as Aa, RadioGroup as Pa, Radio as $a, Picker as Ra, Tabs as Ea, Tab as Ia, Tag as Ga } from "vant";
const ht = (t, n, i, e) => {
  const s = {};
  for (const a in t)
    s[a] = n(t[a]).map((d) => ({
      ...d,
      [e]: i(d) || !!d[e]
    }));
  return s;
}, Pe = (t) => t != null, $e = st({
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
}), Ze = {
  ADD_NEED_IMPORT_STYLES(t) {
    $e.needImportStyles.includes(t) || $e.needImportStyles.push(t);
  },
  //设置字典配置
  SET_DICT_SETTING(t) {
    $e.dictConfig = t;
  },
  //设置字典数据值
  SET_DICT_CODES(t) {
    $e.dictCodes = t;
  },
  //添加正在请求的字典类型字段
  ADD_IS_EGTTING_DICT_TYPES(t) {
    const i = [...t.split(","), ...$e.isGettingDictTypes], e = new Set(i);
    $e.isGettingDictTypes = Array.from(e);
  },
  //去除正在请求的字典类型字段
  REMOVE_IS_EGTTING_DICT_TYPES(t) {
    const n = t.split(","), i = [...new Set($e.isGettingDictTypes)].filter(
      (e) => !new Set(n).has(e)
    );
    $e.isGettingDictTypes = Array.from(i);
  },
  //设置是否正在请求所有字典数据
  SETTING_ISGETTING_ALL_DICT_TYPES(t) {
    $e.isGettingAllDictTypes = t;
  },
  //添加找不到的字典类型字段
  ADD_UNFIND_DICT_TYPES(t) {
    const i = [...t.split(","), ...$e.unfindDictTypes], e = new Set(i);
    $e.unfindDictTypes = Array.from(e);
  },
  //去除找不到的字典类型字段
  REMOVE_UNFIND_DICT_TYPES(t) {
    const n = t.split(","), i = [...new Set($e.unfindDictTypes)].filter(
      (e) => !new Set(n).has(e)
    );
    $e.unfindDictTypes = Array.from(i);
  }
}, xa = {
  getDictDataObj(t) {
    return new Promise((n, i) => {
      if (!t)
        return;
      const {
        getLoginStatusFunc: e,
        storage: s,
        dictDataKey: a,
        getDictCodeApi: d,
        usuallyGetDictTypes: f,
        formatterRequest: l,
        query: u,
        versionKey: D,
        format: y,
        localDictCodes: j,
        formatterDictList: K,
        formatterDictVersion: $,
        isGetAll: A,
        filterDataFun: U,
        disabledDataFun: ne
      } = $e.dictConfig;
      if (!e()) {
        i("请先登录");
        return;
      }
      const x = $e.dictCodes || j;
      if (!x[t] || x[t].length === 0) {
        if ($e.isGettingDictTypes.includes(t) || $e.isGettingAllDictTypes)
          return;
        if (Ze.ADD_IS_EGTTING_DICT_TYPES(t), $e.unfindDictTypes.includes(t)) {
          i(`不存在类型为：${t} 的字典字段，请确认后再填写`);
          return;
        }
        Ze.ADD_UNFIND_DICT_TYPES(t), d(l(u, t)).then((ee) => {
          Ze.REMOVE_IS_EGTTING_DICT_TYPES(t);
          const le = $(ee), oe = s.getItem(D);
          if (le !== oe) {
            let I = "";
            if (A)
              I = "", Ze.SETTING_ISGETTING_ALL_DICT_TYPES(!0);
            else {
              if (f) {
                const q = Object.keys(x), Z = f.split(","), L = Object.keys(j), ue = q.filter((se) => !L.includes(se)), N = Z.filter((se) => L.includes(se) ? (console.warn(`注意：usuallyGetDictTypes配置与本地字典配置的字典类型${se}冲突`), !1) : !0), P = ue.concat(N);
                P.push(t), I = Array.from(new Set(P)).join(",");
              } else {
                const q = Object.keys(x), Z = Object.keys(j), L = q.filter((N) => !Z.includes(N));
                L.push(t), I = Array.from(new Set(L)).join(",");
              }
              Ze.ADD_IS_EGTTING_DICT_TYPES(I);
            }
            d(l(u, I)).then(
              (q) => {
                const Z = K(
                  q,
                  t
                );
                if (!(Z[t] && Z[t].length > 0)) {
                  i(
                    `不存在类型为：${t} 的字典字段，请确认后再填写`
                  );
                  return;
                }
                Ze.REMOVE_UNFIND_DICT_TYPES(t);
                const L = $(q), ue = Object.assign(
                  JSON.parse(JSON.stringify(j)),
                  Z
                ), N = ht(ue, U, ne, y == null ? void 0 : y.disabled);
                s.setItem(a, JSON.stringify(N)), s.setItem(D, L), Ze.SET_DICT_CODES(N), n($e.dictCodes), $e.isGettingAllDictTypes ? Ze.SETTING_ISGETTING_ALL_DICT_TYPES(!1) : Ze.REMOVE_IS_EGTTING_DICT_TYPES(I);
              }
            );
          } else {
            const I = K(
              ee,
              t
            );
            if (!(I[t] && I[t].length > 0)) {
              i(`不存在类型为：${t} 的字典字段，请确认后再填写`);
              return;
            }
            Ze.REMOVE_UNFIND_DICT_TYPES(t);
            const q = $e.dictCodes || j, Z = ht(I, U, ne, y == null ? void 0 : y.disabled);
            Object.assign(q, Z), s.setItem(a, JSON.stringify(q)), Ze.SET_DICT_CODES(q), n($e.dictCodes);
          }
        });
      } else
        Ze.REMOVE_UNFIND_DICT_TYPES(t), Ze.SET_DICT_CODES(x), n($e.dictCodes);
    });
  }
}, m = {
  state: $e,
  mutations: Ze,
  actions: xa
}, Na = { class: "van-action-sheet-dict van-cell-dict van-cell vue3-vant4-dict-pd-0" }, Ot = /* @__PURE__ */ Object.assign({
  name: "DictActionSheet"
}, {
  __name: "index",
  props: {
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
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = et(), a = i, d = t, { inheritClass: f, isLink: l, data: u, dictType: D, disabledObj: y, filterDataFun: j, disabledDataFun: K, keyValue: $ } = Be(d), A = lt(m.state.dictConfig);
    let U = k("");
    const ne = st({ list: [] }), x = k(!1), ee = (te) => {
      var re;
      ne.list = JSON.parse(JSON.stringify(te)), ne.list.length > 0 && ((re = ne.list[0]) != null && re.name) || (ne.list = ne.list.map((M) => ({
        name: M,
        [A.format.value]: M
      })));
    }, le = _(() => m.state.isGettingAllDictTypes), oe = _(() => m.state.isGettingDictTypes);
    ce(u, (te) => {
      te && ee(te);
    }, {
      immediate: !0
      // 首次执行
    }), ce(oe, (te) => {
      !te.includes(D.value) && !(u != null && u.value) && I();
    }), ce(le, (te) => {
      !te && !(u != null && u.value) && I();
    });
    const I = async () => {
      if (!D.value || u.value && u.value.length >= 0)
        return;
      let te = [];
      if (typeof D.value == "object") {
        U.value = D.value.type;
        const re = await m.actions.getDictDataObj(U.value);
        te = [].concat(re[U.value]);
        const {
          filters: M,
          filterType: F = A.format.value,
          reverse: E = !1
        } = D.value, b = typeof M == "string" ? M.split(",") : M;
        E ? te = te.filter((z) => !b.includes(z[F])) : te = te.filter((z) => b.includes(z[F]));
      } else {
        U.value = D.value;
        const re = await m.actions.getDictDataObj(U.value);
        te = [].concat(re[U.value]);
      }
      if (j.value && (te = j.value(te)), K.value)
        te = te.map((re) => ({
          ...re,
          [A.format.disabled]: K.value(re)
        }));
      else if (y.value) {
        const {
          disabledValues: re,
          disabledType: M = A.format.value,
          reverse: F = !1
        } = y.value, E = typeof re == "string" ? re.split(",") : re;
        F ? te = te.map((b) => {
          const z = JSON.parse(JSON.stringify(b));
          return z[A.format.disabled] = !E.includes(z[M]) || z[A.format.disabled], z;
        }) : te = te.map((b) => {
          const z = JSON.parse(JSON.stringify(b));
          return z[A.format.disabled] = E.includes(z[M]) || z[A.format.disabled], z;
        });
      }
      ne.list = te.map((re) => ({
        name: re[A.format.label],
        color: re[A.format.color],
        icon: re[A.format.icon],
        disabled: re[A.format.disabled],
        ...re
      }));
    }, q = (te, re) => {
      $.value ? a("dictChange", te) : a("dictChange", te[A.format.value]), a("action-sheet-select", te, re), x.value = !1;
    };
    ot(() => {
      u != null && u.value || I();
    });
    const Z = _(() => {
      const te = {};
      return Object.entries(e).forEach(([re, M]) => {
        !re.startsWith("action-sheet-") && !re.startsWith("onActionSheet") && (f.value ? te[re] = M : re !== "class" && (re === "cell-class" ? te.class = M : te[re] = M));
      }), te;
    }), L = _(() => {
      const te = {};
      return Object.entries(e).forEach(([re, M]) => {
        if (re.startsWith("action-sheet-")) {
          const F = re.replace("action-sheet-", "");
          te[F] = M;
        }
        if (re.startsWith("onActionSheet")) {
          const F = re.replace("ActionSheet", "");
          te[F] = M;
        }
      }), te;
    }), ue = _(() => {
      const te = {};
      return Object.entries(s).forEach(([re, M]) => {
        if (re.startsWith("action-sheet-")) {
          const F = re.replace("action-sheet-", "");
          te[F] = {
            originalName: re,
            slotContent: M
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), te;
    }), N = k(null), P = () => N.value, R = k(null);
    return n({ getVanCellRef: P, getVanActionSheetRef: () => R.value }), (te, re) => (fe(), we("div", Na, [
      Ve(p(Qt), G({
        ref_key: "VanCellRef",
        ref: N
      }, Z.value, {
        "is-link": p(l),
        onClick: re[0] || (re[0] = (M) => x.value = !0)
      }), be({ _: 2 }, [
        ve(te.$slots, (M, F, E) => ({
          name: F,
          fn: H((b) => [
            F.startsWith("action-sheet-") ? ke("", !0) : ge(te.$slots, F, G({ key: E }, b))
          ])
        }))
      ]), 1040, ["is-link"]),
      Ve(p(Va), G({
        ref_key: "VanActionSheetRef",
        ref: R,
        show: x.value,
        "onUpdate:show": re[1] || (re[1] = (M) => x.value = M),
        actions: ne.list
      }, L.value, { onSelect: q }), be({ _: 2 }, [
        ve(ue.value, (M, F, E) => ({
          name: F,
          fn: H((b) => [
            ge(te.$slots, M.originalName, G({ key: E }, b))
          ])
        }))
      ]), 1040, ["show", "actions"])
    ]));
  }
}), Ba = {
  List: ["list", "pull-refresh", "empty"],
  Popover: ["popover"],
  ActionSheet: ["cell", "action-sheet"],
  Cell: ["cell"],
  // 按钮组件（仅依赖基础button）
  Button: ["button"],
  // 日历组件（依赖基础图标、表单字段，最后是日历本身）
  Calendar: ["icon", "field", "calendar"],
  // 级联选择器（基础组件→容器→选择器→级联组件）
  Cascader: ["toast", "icon", "field", "popup", "picker", "cascader"],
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
  // 下拉组件（依赖popup，但在映射中未显式声明，保持原结构）
  DropdownItem: ["dropdown-item"],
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
    "popup"
  ],
  // 单选框（基础字段→单选框组→单选框）
  Radio: ["field", "radio-group", "radio"],
  // 选择器（基础组件→弹出层→选择器）
  Select: ["icon", "field", "popup", "picker"],
  // 标签页（标签组→标签项）
  Tabs: ["tabs", "tab"],
  // 标签组件（基础组件）
  Tag: ["tag"],
  // 时间选择（基础组件→弹出层→时间选择器）
  Time: ["icon", "field", "popup", "time-picker"],
  // 时间范围选择（基础组件→选择器组→时间选择器）
  TimeRange: ["icon", "field", "popup", "picker-group", "time-picker"]
};
function Ne(t, n = Ba) {
  return n[t] ? n[t].map((i) => `vant/es/${i}/style`) : [];
}
function Wa(t = {}) {
  const {
    componentsPreFix: n = "Dict",
    from: i = "vue3-vant4-dict"
  } = t;
  return (e) => {
    if (e.startsWith(n)) {
      const s = e.slice(n.length), a = Ne(s);
      return {
        from: i,
        // 组件导入路径
        name: s,
        // 导入的组件名（与导出的命名一致）
        sideEffects: a,
        // 样式路径
        as: `${n}${s}`
      };
    }
  };
}
const ra = [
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
  "dropdown-item"
  // 下拉组件（依赖popup等）
];
function sa(t) {
  const n = t.match(/vant\/es\/([^\/]+)\/style/);
  return n ? n[1] : "";
}
function La(t) {
  return [...t].sort((n, i) => {
    const e = sa(n), s = sa(i), a = ra.indexOf(e), d = ra.indexOf(s);
    return a !== -1 && d !== -1 ? a - d : a !== -1 ? -1 : d !== -1 ? 1 : e.localeCompare(s);
  });
}
Ot.install = function(t, n = "Dict") {
  const i = Ot.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Ot);
};
const Ma = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ot
}, Symbol.toStringTag, { value: "Module" })), Ka = (t, n, i) => new Promise((e, s) => {
  const { format: a } = m.state.dictConfig, d = m.state.dictCodes;
  let f = [];
  if (!d || !d[n])
    if (m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes) {
      const l = setInterval(() => {
        if (!(m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes)) {
          if (clearInterval(l), f = m.state.dictCodes[n], !f) {
            s(`不存在类型为：${n} 的字典字段，请确认后再填写`);
            return;
          }
          const u = f.find((D) => D[a.value] === t);
          e(u ? u[a.label] : i ?? "");
        }
      }, 1e3);
    } else
      m.actions.getDictDataObj(n).then((l) => {
        if (f = l[n], !f) {
          s(`不存在类型为：${n} 的字典字段，请确认后再填写`);
          return;
        }
        const u = f.find((D) => D[a.value] === t);
        e(u ? u[a.label] : i ?? "");
      });
  else {
    f = d[n];
    const l = f.find((u) => u[a.value] === t);
    e(l ? l[a.label] : i ?? "");
  }
});
function Ft(t, n, i, e) {
  const s = [];
  for (let a = 0; a < t.length; a++) {
    const d = n.find((f) => f[i.value] === t[a]);
    d ? s.push(d) : s.push({
      [i.label]: e,
      [i.value]: t[a]
    });
  }
  return s;
}
const fa = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFun: (s, a) => s.map((d) => d[a.label]).join(","),
    spacer: ","
  };
  return Object.assign(e, i), new Promise((s, a) => {
    let d = [];
    Array.isArray(t) ? d = t : typeof t == "string" && (d = t.split(e.spacer));
    const { format: f } = m.state.dictConfig, l = m.state.dictCodes;
    let u = [];
    if (!l || !l[n])
      if (m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes) {
        const D = setInterval(() => {
          if (!(m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes)) {
            if (clearInterval(D), u = m.state.dictCodes[n], !u) {
              a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
              return;
            }
            const y = Ft(
              d,
              u,
              f,
              e.defaultVal
            );
            s(
              y && y.length > 0 ? e.formatFun(y, f) : e.defaultVal
            );
          }
        }, 1e3);
      } else
        m.actions.getDictDataObj(n).then((D) => {
          if (u = D[n], !u) {
            a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
            return;
          }
          const y = Ft(
            d,
            u,
            f,
            e.defaultVal
          );
          s(
            y && y.length > 0 ? e.formatFun(y, f) : e.defaultVal
          );
        });
    else {
      u = l[n];
      const D = Ft(
        d,
        u,
        f,
        e.defaultVal
      );
      s(
        D && D.length > 0 ? e.formatFun(D, f) : e.defaultVal
      );
    }
  });
}, Ja = (t, n, i) => new Promise((e, s) => {
  const { format: a } = m.state.dictConfig, d = m.state.dictCodes;
  let f = [];
  if (!d || !d[n])
    if (m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes) {
      const l = setInterval(() => {
        if (!(m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes)) {
          if (clearInterval(l), f = m.state.dictCodes[n], !f) {
            s(`不存在类型为：${n} 的字典字段，请确认后再填写`);
            return;
          }
          const u = f.find((D) => D[a.label] === t);
          e(u ? u[a.value] : i ?? "");
        }
      }, 1e3);
    } else
      m.actions.getDictDataObj(n).then((l) => {
        if (f = l[n], !f) {
          s(`不存在类型为：${n} 的字典字段，请确认后再填写`);
          return;
        }
        const u = f.find((D) => D[a.label] === t);
        e(u ? u[a.value] : i ?? "");
      });
  else {
    f = d[n];
    const l = f.find((u) => u[a.label] === t);
    e(l ? l[a.value] : i ?? "");
  }
});
function kt(t, n, i, e) {
  const s = [];
  for (let a = 0; a < t.length; a++) {
    const d = n.find((f) => f[i.label] === t[a]);
    d ? s.push(d) : s.push({
      [i.label]: t[a],
      [i.value]: e
    });
  }
  return s;
}
const Ya = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFun: (s, a) => s.map((d) => d[a.value]).join(","),
    spacer: ","
  };
  return Object.assign(e, i), new Promise((s, a) => {
    let d = [];
    Array.isArray(t) ? d = t : typeof t == "string" && (d = t.split(e.spacer));
    const { format: f } = m.state.dictConfig, l = m.state.dictCodes;
    let u = [];
    if (!l || !l[n])
      if (m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes) {
        const D = setInterval(() => {
          if (!(m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes)) {
            if (clearInterval(D), u = m.state.dictCodes[n], !u) {
              a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
              return;
            }
            const y = kt(
              d,
              u,
              f,
              e.defaultVal
            );
            s(
              y && y.length > 0 ? e.formatFun(y, f) : e.defaultVal
            );
          }
        }, 1e3);
      } else
        m.actions.getDictDataObj(n).then((D) => {
          if (u = D[n], !u) {
            a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
            return;
          }
          const y = kt(
            d,
            u,
            f,
            e.defaultVal
          );
          s(
            y && y.length > 0 ? e.formatFun(y, f) : e.defaultVal
          );
        });
    else {
      u = l[n];
      const D = kt(
        d,
        u,
        f,
        e.defaultVal
      );
      s(
        D && D.length > 0 ? e.formatFun(D, f) : e.defaultVal
      );
    }
  });
}, Ua = (t) => new Promise((n, i) => {
  let e = [], s = "";
  Array.isArray(t) ? (s = t.join(","), e = t) : typeof t == "string" && (s = t, e = t.split(","));
  const a = m.state.dictCodes, d = m.state.dictConfig;
  if (!a || JSON.stringify(a) === "{}")
    m.mutations.ADD_IS_EGTTING_DICT_TYPES(s), d.getDictCodeApi(d.formatterRequest(d.query, s)).then((f) => {
      m.mutations.REMOVE_IS_EGTTING_DICT_TYPES(s);
      const l = d.formatterDictList(f, t), u = ht(l, d.filterDataFun, d.disabledDataFun), D = JSON.parse(JSON.stringify(u)), y = Object.assign(m.state.dictCodes, D);
      d.storage.setItem(
        d.dictDataKey,
        JSON.stringify(y)
      ), m.mutations.SET_DICT_CODES(y), n(u);
    });
  else {
    const f = [], l = {};
    for (let u = 0; u < e.length; u++) {
      if (a[e[u]]) {
        l[e[u]] = a[e[u]];
        continue;
      }
      f.push(e[u]);
    }
    f.length > 0 ? (m.mutations.ADD_IS_EGTTING_DICT_TYPES(f.join(",")), d.getDictCodeApi(
      d.formatterRequest(d.query, f.join(","))
    ).then((u) => {
      m.mutations.REMOVE_IS_EGTTING_DICT_TYPES(f.join(","));
      const D = d.formatterDictList(u, t), y = ht(D, d.filterDataFun, d.disabledDataFun), j = JSON.parse(JSON.stringify(y)), K = Object.assign(m.state.dictCodes, j);
      d.storage.setItem(
        d.dictDataKey,
        JSON.stringify(K)
      ), m.mutations.SET_DICT_CODES(K);
      const $ = Object.assign(l, j), A = [];
      for (const U in $)
        (!$[U] || $[U].length === 0) && A.push(U);
      A.length > 0 && i(
        `不存在类型为：${A.join(
          "、"
        )} 的字典字段，请确认后再填写`
      ), n($);
    })) : n(l);
  }
}), ea = (t, n, i) => new Promise((e, s) => {
  const { format: a } = m.state.dictConfig, d = m.state.dictCodes;
  let f = [];
  if (!d || !d[n])
    if (m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes) {
      const l = setInterval(() => {
        if (!(m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes)) {
          if (clearInterval(l), f = m.state.dictCodes[n], !f) {
            s(`不存在类型为：${n} 的字典字段，请确认后再填写`);
            return;
          }
          const u = f.find((D) => D[a.value] === t);
          e(u || (i ?? ""));
        }
      }, 1e3);
    } else
      m.actions.getDictDataObj(n).then((l) => {
        if (f = l[n], !f) {
          s(`不存在类型为：${n} 的字典字段，请确认后再填写`);
          return;
        }
        const u = f.find((D) => D[a.value] === t);
        e(u || (i ?? ""));
      });
  else {
    f = d[n];
    const l = f.find((u) => u[a.value] === t);
    e(l || (i ?? ""));
  }
}), wt = /* @__PURE__ */ Object.assign({
  name: "DictButton"
}, {
  __name: "index",
  props: {
    modelValue: {
      type: [String, Number],
      required: !0
    },
    dictType: {
      type: [String],
      required: !0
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
    }
  },
  setup(t, { expose: n }) {
    const i = t, { modelValue: e, dictType: s, judgeTypeFun: a, type: d, judgeColorFun: f, color: l, judgeDisabledFun: u, disabled: D } = Be(i), y = lt(m.state.dictConfig), j = _(() => a.value ? a.value(e.value) : d.value ? d.value : A.value && A.value[y.format.type] ? A.value[y.format.type] : "primary"), K = _(() => f.value ? f.value(e.value) : l.value ? l.value : A.value && A.value[y.format.color] ? A.value[y.format.color] : ""), $ = _(() => A.value && A.value[y.format.disabled] ? A.value[y.format.disabled] : u.value ? u.value(e.value) : !!D.value);
    let A = k(null), U = k(null);
    ua(() => {
      ea(e.value, s.value).then((ee) => {
        A.value = ee, U.value = ee[y.format.label];
      });
    });
    const ne = k(null);
    return n({ getVanButtonRef: () => ne.value }), (ee, le) => (fe(), Ce(p(Ca), G({
      class: "van-button-dict",
      ref_key: "VanButtonRef",
      ref: ne,
      text: p(U),
      type: j.value,
      color: K.value,
      disabled: $.value
    }, ee.$attrs), be({ _: 2 }, [
      ve(ee.$slots, (oe, I, q) => ({
        name: I,
        fn: H((Z) => [
          ge(ee.$slots, I, G({ key: q }, Z))
        ])
      }))
    ]), 1040, ["text", "type", "color", "disabled"]));
  }
});
wt.install = function(t, n = "Dict") {
  const i = wt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, wt);
};
const za = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wt
}, Symbol.toStringTag, { value: "Module" })), la = {
  date: "yyyy-MM-dd",
  month: "yyyy-MM",
  datetime: "yyyy-MM-dd hh:mm:ss",
  time: "hh:mm:ss",
  year: "yyyy"
}, vt = (t) => {
  const n = t.replace(/-|\./g, "/");
  var i = new Date(t), e = new Date(n);
  return !isNaN(i.getTime()) || !isNaN(e.getTime());
}, ye = (t, n = "datetime", i) => {
  if (!t || !n)
    return i ?? "";
  if (Object.keys(la).includes(n) && (n = la[n]), t = qa(t), t instanceof Date || (typeof t == "number" || vt(t) ? t = new Date(t) : t = new Date(Number(t))), n === "timestamp")
    return t.getTime();
  const e = {
    "M+": t.getMonth() + 1,
    "d+": t.getDate(),
    "h+": t.getHours(),
    "m+": t.getMinutes(),
    "s+": t.getSeconds(),
    "q+": Math.floor((t.getMonth() + 3) / 3),
    S: t.getMilliseconds()
  };
  /(y+)/.test(n) && (n = n.replace(RegExp.$1, String(t.getFullYear()).substr(4 - RegExp.$1.length)));
  for (const s in e) {
    const a = new RegExp(`(${s})`);
    a.test(n) && (n = n.replace(a, RegExp.$1.length === 1 ? e[s] : ("00" + e[s]).substr(String(e[s]).length)));
  }
  return n;
};
function qa(t) {
  if (typeof t != "string" && typeof t != "number")
    return t;
  typeof t == "string" && (t = t.replace(/-/g, "/"));
  const n = String(t);
  if (!/^\d+$/.test(n))
    return n;
  const i = n.length;
  if (i === 4) {
    const e = `${n}/01/01`;
    return vt(e) ? e : t;
  } else if (i === 6) {
    const e = n.substring(0, 4), s = n.substring(4, 6), a = `${e}/${s}/01`;
    return vt(a) ? a : t;
  } else if (i === 8) {
    const e = n.substring(0, 4), s = n.substring(4, 6), a = n.substring(6, 8), d = `${e}/${s}/${a}`;
    return vt(d) ? d : t;
  } else if (i === 10) {
    const e = n.substring(0, 4), s = n.substring(4, 6), a = n.substring(6, 8), d = n.substring(8, 10), f = `${e}/${s}/${a} ${d}:00:00`;
    return vt(f) ? f : t;
  } else if (i === 12) {
    const e = n.substring(0, 4), s = n.substring(4, 6), a = n.substring(6, 8), d = n.substring(8, 10), f = n.substring(10, 12), l = `${e}/${s}/${a} ${d}:${f}:00`;
    return vt(l) ? l : t;
  } else if (i === 14) {
    const e = n.substring(0, 4), s = n.substring(4, 6), a = n.substring(6, 8), d = n.substring(8, 10), f = n.substring(10, 12), l = n.substring(12, 14), u = `${e}/${s}/${a} ${d}:${f}:${l}`;
    return vt(u) ? u : t;
  } else
    return t;
}
function nt(t) {
  const n = ya(t, null);
  if (n) {
    const i = Da(), { link: e, unlink: s, internalChildren: a } = n;
    e(i), Sa(() => s(i));
    const d = _(() => a.indexOf(i));
    return {
      parent: n,
      index: d
    };
  }
  return {
    parent: null,
    index: k(-1)
  };
}
const rt = Symbol("van-form"), Za = { class: "van-calendar-dict van-cell-dict van-cell vue3-vant4-dict-pd-0" }, jt = /* @__PURE__ */ Object.assign({
  name: "DictCalendar"
}, {
  __name: "index",
  props: {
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
      validate(t) {
        return ["single", "multiple", "range"].includes(t);
      }
    },
    formateShowValue: {
      type: Function,
      default: (t, n = "") => t && t.length > 0 ? `选择了 ${t.length} 个日期` : n || ""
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
      type: String,
      default: ""
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "calendar-confirm"],
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = et(), a = i, d = t, { inheritClass: f, calendarTitle: l, showArrow: u, clearable: D, calendarType: y, formateShowValue: j, spacer: K, format: $, valueFormat: A, defaultVal: U, modelValue: ne } = Be(d);
    let x = k(""), ee = k(!1), le = k("");
    const oe = _(() => {
      const b = !!Z("disabled"), z = !!Z("readonly");
      return !(b || z);
    }), I = async (b) => {
      if (await Ae(), !b || b.length === 0 || b === U.value) {
        x.value = U.value, re.value.reset();
        return;
      }
      if (y.value === "multiple")
        if (A.value) {
          const z = [];
          for (let B = 0; B < b.length; B++)
            z.push(new Date(b[B]));
          re.value.reset(z);
          const ie = z.map((B) => ye(B, $.value, U.value));
          x.value = j.value(ie, U.value);
        } else {
          re.value.reset(b);
          const z = b.map((ie) => ye(ie, $.value, U.value));
          x.value = j.value(z, U.value);
        }
      else if (y.value === "range") {
        if (A.value) {
          const ie = [];
          for (let V = 0; V < b.length; V++)
            ie.push(new Date(b[V]));
          re.value.reset(ie);
          const B = ie.map((V) => ye(V, $.value, U.value));
          x.value = B.join(K.value);
        } else {
          re.value.reset(b);
          const ie = b.map((B) => ye(B, $.value, U.value));
          x.value = j.value(ie, U.value);
        }
        const z = b.map((ie) => ye(ie, $.value, U.value));
        x.value = z.join(K.value);
      } else if (A.value) {
        const z = ye(b, "yyyy-MM-dd");
        re.value.reset(new Date(z)), x.value = ye(b, $.value, U.value);
      } else
        x.value = ye(b, $.value, U.value), re.value.reset(b);
    };
    ce(() => ne, (b) => {
      le.value = b.value;
    }, {
      deep: !0,
      immediate: !0
    }), ce(le, (b, z) => {
      b !== z && (I(b), a("update:modelValue", b));
    }, {
      immediate: !0
    }), ce(ee, async (b) => {
      b && (await Ae(), I(le.value));
    });
    const { parent: q } = nt(rt), Z = (b) => {
      if (Pe(e[b]))
        return e[b];
      if (q && Pe(q.props[b]))
        return q.props[b];
    }, L = (b) => {
      if (A.value ? y.value === "multiple" || y.value === "range" ? le.value = b.map((z) => ye(z, A.value, U.value)) : le.value = ye(b, A.value, U.val) : le.value = b, y.value === "multiple") {
        const z = b.map((ie) => ye(ie, $.value, U.value));
        x.value = j.value(z, U.value);
      } else if (y.value === "range")
        if (b.length === 0)
          x.value = U.value;
        else {
          const z = [
            ye(b[0], $.value, U.value),
            ye(b[1], $.value, U.value)
          ];
          x.value = z.join(K.value);
        }
      else
        x.value = ye(b, $.value, U.value);
      ee.value = !1, setTimeout(() => {
        a("dictChange", le.value), a("calendar-confirm", b);
      }, 0);
    }, ue = () => {
      oe.value && (ee.value = !0);
    }, N = _(() => {
      const b = {};
      return Object.entries(s).forEach(([z, ie]) => {
        if (z.startsWith("calendar-")) {
          const B = z.replace("calendar-", "");
          b[B] = {
            originalName: z,
            slotContent: ie
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), b;
    }), P = _(() => {
      const b = {};
      return Object.entries(e).forEach(([z, ie]) => {
        !z.startsWith("calendar-") && !z.startsWith("onCalendar") && (f.value ? b[z] = ie : z !== "class" && (z === "field-class" ? b.class = ie : b[z] = ie));
      }), b;
    }), R = _(() => {
      const b = {};
      return Object.entries(e).forEach(([z, ie]) => {
        if (z.startsWith("calendar-")) {
          const B = z.replace("calendar-", "");
          b[B] = ie;
        }
        if (z.startsWith("onCalendar")) {
          const B = z.replace("Calendar", "");
          b[B] = ie;
        }
      }), b;
    }), se = async () => {
      le.value = y === "single" ? "" : [], I(le.value), await Ae(), setTimeout(() => {
        a("dictChange", le.value);
      }, 0);
    }, te = _(() => {
      const b = e.arrowDirection || e["arrow-direction"];
      return b ? `arrow-${b}` : "arrow";
    }), re = k(null), M = () => re.value, F = k(null);
    return n({ getVanCalendarRef: M, getVanFieldRef: () => F.value }), (b, z) => (fe(), we("div", Za, [
      Ve(p(Xe), G({
        ref_key: "VanFieldRef",
        ref: F,
        type: "text"
      }, P.value, {
        readonly: "",
        modelValue: p(x),
        "onUpdate:modelValue": z[0] || (z[0] = (ie) => ct(x) ? x.value = ie : x = ie),
        "is-link": oe.value && p(u),
        onClick: ue
      }), be({ _: 2 }, [
        ve(b.$slots, (ie, B, V) => ({
          name: B,
          fn: H((J) => [
            B.startsWith("calendar-") ? ke("", !0) : ge(b.$slots, B, G({ key: V }, J))
          ])
        })),
        oe.value ? {
          name: "right-icon",
          fn: H(() => [
            p(le) && p(le).length !== 0 && p(D) ? (fe(), Ce(p(Je), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: Ke(se, ["stop"])
            })) : tt((fe(), Ce(p(Je), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: te.value,
              name: te.value
            }, null, 8, ["name"])), [
              [at, !p(u)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["modelValue", "is-link"]),
      Ve(p(_a), G({
        ref_key: "VanCalendarRef",
        ref: re,
        show: p(ee),
        "onUpdate:show": z[1] || (z[1] = (ie) => ct(ee) ? ee.value = ie : ee = ie),
        title: p(l) || b.$attrs.title
      }, R.value, {
        type: p(y),
        onConfirm: L
      }), be({ _: 2 }, [
        ve(N.value, (ie, B, V) => ({
          name: B,
          fn: H((J) => [
            ge(b.$slots, ie.originalName, G({ key: V }, J))
          ])
        }))
      ]), 1040, ["show", "title", "type"])
    ]));
  }
});
jt.install = function(t, n = "Dict") {
  const i = jt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, jt);
};
const Ha = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jt
}, Symbol.toStringTag, { value: "Module" })), ta = (t, n, i) => {
  const e = {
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
  Object.assign(e, n), i || (i = {
    [e.idField]: e.firstId,
    [e.levelField]: e.level,
    [e.labelArrField]: [],
    [e.valueArrField]: [],
    [e.idArrField]: []
  });
  for (var s = [], a, d = 0; d < t.length; d++)
    if (t[d][e.parentIdField] === i[e.idField]) {
      var f = t[d];
      f[e.levelField] = i[e.levelField] + 1, f[e.labelArrField] = i[e.labelArrField].concat(f[e.labelField]), f[e.idArrField] = i[e.idArrField].concat(f[e.idField]), f[e.valueArrField] = i[e.valueArrField].concat(f[e.valueField]), a = ta(t, n, f), a.length > 0 ? (f[e.childrenField] = a, f[e.leafField] = !1) : f[e.leafField] = !0, s.push(f);
    }
  return s;
};
function ft(t, n, i) {
  const e = {
    idField: "id",
    //唯一标识字段名
    parentIdField: "parentId"
    //父节点唯一标识字段名
  };
  Object.assign(e, i);
  const s = n.find((a) => a[e.idField] === t);
  return s ? ft(s[e.parentIdField], n, e).concat([s]) : [];
}
function gt(t, n, i) {
  const e = {
    idField: "id",
    labelField: "label",
    //唯一标识字段名
    parentIdField: "parentId"
    //父节点唯一标识字段名
  };
  Object.assign(e, i);
  const s = n.find((a) => a[e.labelField] === t);
  return ft(s[e.idField], n, e);
}
const Zt = (t, n, i) => {
  const e = {
    valueField: "value",
    childrenField: "children"
    //子节点标识字段名
  };
  return Object.assign(e, i), n.reduce((s, a) => {
    if (a[e.valueField] === t)
      s.push(a);
    else if (a[e.childrenField] && a[e.childrenField].length) {
      const d = Zt(t, a[e.childrenField], i);
      d && d.length && s.unshift(a, ...d);
    }
    return s;
  }, []);
}, pt = (t, n) => {
  const i = t.__vccOpts || t;
  for (const [e, s] of n)
    i[e] = s;
  return i;
}, Qa = { class: "van-cascader-dict van-cell-dict van-cell vue3-vant4-dict-pd-0" }, Xa = { class: "vant_cascader_title" }, en = /* @__PURE__ */ Object.assign({
  name: "DictCascader"
}, {
  __name: "index",
  props: {
    cascaderTitle: {
      type: String,
      default: ""
    },
    showTipsFun: {
      type: Function,
      default: (t) => {
        Oa(t);
      }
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
      validator(t) {
        return ["top", "bottom", "left", "right", "center"].includes(t);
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
    }
  },
  emits: ["dictChange", "update:modelValue", "cascader-confirm", "cascader-cancel", "cascader-finish", "cascader-close", "cascader-change"],
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = et(), { parent: a } = nt(rt), d = i, f = t, { cascaderTitle: l, showTipsFun: u, inheritClass: D, cascaderFieldNames: y, popupRound: j, popupPosition: K, showArrow: $, clearable: A, showValueFun: U, lastLevel: ne, delChildren: x, tips: ee, minLevel: le, maxLevel: oe, cascaderPlaceholder: I, cascaderCancelButtonText: q, cascaderConfirmButtonText: Z, treeData: L, spacer: ue, finish: N, keyValue: P, dictType: R, modelValue: se, disabledObj: te, filterDataFun: re, disabledDataFun: M } = Be(f);
    let F = k(null), E = k([]), b = k(null);
    const z = k("");
    let ie = k(!1), B = k(""), V = k("");
    const J = st({ list: [] }), ae = lt(m.state.dictConfig), he = (o, g) => U.value ? U.value(o, g) : o.map((C) => C[Q.value.labelField]).join(g), Se = (o) => {
      if (Pe(e[o]))
        return e[o];
      if (a && Pe(a.props[o]))
        return a.props[o];
    }, De = (o) => {
      N.value && qe(o.value), setTimeout(() => {
        d("cascader-finish", o);
      }, 0);
    }, Oe = () => {
      setTimeout(() => {
        d("cascader-close");
      }, 0);
    }, Le = (o) => {
      b.value = o.tabIndex, E.value = o.selectedOptions, setTimeout(() => {
        d("cascader-change", o);
      }, 0);
    }, Ye = (o) => {
      const g = Te.value;
      if (o)
        for (let C = 0; C < o.length; C++)
          if (o[C][g.children])
            o[C][g.children].length > 0 ? Ye(o[C][g.children]) : delete o[C][g.children];
          else
            continue;
    }, Ee = async () => {
      if (!R.value || L.value && L.value.length >= 0)
        return;
      let o = [];
      if (typeof R.value == "object") {
        V.value = R.value.type;
        const g = await m.actions.getDictDataObj(V.value);
        o = [].concat(g[V.value]);
        const {
          filters: C,
          filterType: X = Te.value.value,
          reverse: de = !1
        } = R.value, me = typeof C == "string" ? C.split(",") : C;
        de ? o = o.filter((_e) => !me.includes(_e[X])) : o = o.filter((_e) => me.includes(_e[X]));
      } else {
        V.value = R.value;
        const g = await m.actions.getDictDataObj(V.value);
        o = [].concat(g[V.value]);
      }
      if (re.value && (o = re.value(o)), M.value)
        o = o.map((g) => ({
          ...g,
          [ae.format.disabled]: M.value(g)
        }));
      else if (te.value) {
        const {
          disabledValues: g,
          disabledType: C = Te.value.value,
          reverse: X = !1
        } = te.value, de = typeof g == "string" ? g.split(",") : g;
        X ? o = o.map((me) => {
          const _e = JSON.parse(JSON.stringify(me));
          return _e[ae.format.disabled] = !de.includes(_e[C]) || _e[ae.format.disabled], _e;
        }) : o = o.map((me) => {
          const _e = JSON.parse(JSON.stringify(me));
          return _e[ae.format.disabled] = de.includes(_e[C]) || _e[ae.format.disabled], _e;
        });
      }
      J.list = o, Se("required") || J.list.unshift({
        [ae.treeSetting.valueField]: "null",
        [ae.treeSetting.labelField]: "请选择"
      });
    };
    function ze(o, g) {
      if (g === 0)
        return [];
      function C(X, de) {
        const { [Te.value.children]: me, ..._e } = X;
        return de > 1 && Array.isArray(me) && me.length > 0 && (_e[Te.value.children] = me.map((dt) => C(dt, de - 1))), _e;
      }
      return o.map((X) => C(X, g));
    }
    const Re = (o, g) => {
      for (let C = 0; C < o.length; C++) {
        const X = o[C];
        if (X[Q.value.levelField] === g) {
          delete X[Q.value.childrenField];
          continue;
        } else {
          if (!X[Q.value.childrenField])
            continue;
          Re(X[Q.value.childrenField], g);
        }
      }
    }, qe = (o) => {
      var g;
      if (!b.value && b.value !== 0) {
        ie.value = !1;
        return;
      }
      if (!((g = E.value[b.value]) != null && g.disabled)) {
        if (o !== B.value) {
          const C = E.value[b.value][Q.value.childrenField];
          if (ne.value && (C == null ? void 0 : C.length) > 0) {
            const X = ee.value || "请选择最后一级选项";
            u.value(X);
            return;
          } else if (le.value && +le.value > b.value + 1) {
            const X = ee.value || `请选择至少第${le.value}级`;
            u.value(X);
            return;
          }
        }
        B.value = o, ie.value = !1, setTimeout(() => {
          P.value ? (d("dictChange", E.value), d("cascader-confirm", o)) : (d("dictChange", B.value), d("cascader-confirm", o));
        }, 0), z.value = he(E.value, ue.value);
      }
    }, O = () => {
      ie.value = !1, d("cascader-cancel");
    }, Y = _(() => m.state.isGettingAllDictTypes), S = _(() => m.state.isGettingDictTypes), w = _(() => {
      const o = !!Se("disabled"), g = !!Se("readonly");
      return !(o || g);
    }), Q = _(() => {
      const o = JSON.parse(JSON.stringify(ae.treeSetting)), g = e.fieldNames || e["field-names"] || {}, C = Object.assign(y.value, g), X = {
        valueField: C != null && C.value ? C.value : o.valueField,
        labelField: C != null && C.text ? C.text : o.labelField,
        childrenField: C != null && C.children ? C.children : o.childrenField
      };
      return Object.assign(o, X);
    }), pe = _(() => {
      if (L.value && L.value.length >= 0)
        return oe.value || oe.value === 0 ? ze(L.value, +oe.value) : (x.value && Ye(L.value), L.value);
      const o = J.list.map((X) => ({
        ...X,
        disabled: X[ae.format.disabled]
      })), g = ta(o, Q.value), C = JSON.parse(JSON.stringify(g));
      return oe.value && C.length > 0 && Re(C, +oe.value), C || [];
    }), Te = _(() => {
      const o = e.fieldNames || e["field-names"] || {}, g = Object.assign(y.value, o);
      return g.value = g != null && g.value ? g.value : ae.treeSetting.valueField, g.text = g != null && g.text ? g.text : ae.treeSetting.labelField, g.children = g != null && g.children ? g.children : ae.treeSetting.childrenField, g;
    });
    ce(S, (o) => {
      !o.includes(R.value) && !(L != null && L.value) && Ee();
    }), ce(Y, (o) => {
      !o && !(L != null && L.value) && Ee();
    }), ce(() => se, (o) => {
      if (B.value = o.value, pe.value.length > 0 && o.value) {
        const g = Zt(
          o.value,
          pe.value,
          Q.value
        );
        z.value = he(g, ue.value);
      } else
        z.value = "";
    }, {
      immediate: !0,
      deep: !0
    }), ce(B, (o, g) => {
      o !== g && d("update:modelValue", o);
    }), ce(ie, async (o) => {
      o ? F.value = B.value : (F.value = null, Oe());
    }), ce(pe, async (o) => {
      if (!se.value || o.length === 0)
        return;
      const g = Zt(se.value, o, Q.value);
      z.value = he(g, ue.value);
    }, {
      immediate: !0,
      deep: !0
    });
    const je = () => {
      w.value && (ie.value = !0);
    }, Fe = async () => {
      B.value = "", await Ae(), d("dictChange", "");
    }, Me = _(() => {
      const o = e.arrowDirection || e["arrow-direction"];
      return o ? `arrow-${o}` : "arrow";
    });
    ot(() => {
      L != null && L.value || Ee();
    });
    const We = _(() => {
      const o = {};
      return Object.entries(e).forEach(([g, C]) => {
        !g.startsWith("cascader-") && !g.startsWith("onCascader") && !g.startsWith("popup-") && !g.startsWith("onPopup") && (D.value ? o[g] = C : g !== "class" && (g === "field-class" ? o.class = C : o[g] = C));
      }), o;
    }), it = _(() => {
      const o = {};
      return Object.entries(e).forEach(([g, C]) => {
        if (g.startsWith("popup-")) {
          const X = g.replace("popup-", "");
          o[X] = C;
        }
        if (g.startsWith("onPopup")) {
          const X = g.replace("Popup", "");
          o[X] = C;
        }
      }), o;
    }), Ie = _(() => {
      const o = {};
      return Object.entries(s).forEach(([g, C]) => {
        if (g.startsWith("popup-")) {
          const X = g.replace("popup-", "");
          o[X] = {
            originalName: g,
            slotContent: C
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), o;
    }), ut = _(() => {
      const o = {};
      return Object.entries(e).forEach(([g, C]) => {
        if (g.startsWith("cascader-")) {
          const X = g.replace("cascader-", "");
          o[X] = C;
        }
        if (g.startsWith("onCascader")) {
          const X = g.replace("Cascader", "");
          o[X] = C;
        }
      }), o;
    }), Ue = _(() => {
      const o = {};
      return Object.entries(s).forEach(([g, C]) => {
        if (g.startsWith("cascader-")) {
          const X = g.replace("cascader-", "");
          o[X] = {
            originalName: g,
            slotContent: C
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), o;
    }), W = k(null), h = () => W.value, T = k(null), r = () => T.value, c = k(null);
    return n({ getVanFieldRef: h, getVanCascaderRef: r, getVanPopupRef: () => c.value }), (o, g) => (fe(), we("div", Qa, [
      Ve(p(Xe), G({
        ref_key: "VanFieldRef",
        ref: W
      }, We.value, {
        readonly: "",
        modelValue: z.value,
        "onUpdate:modelValue": g[0] || (g[0] = (C) => z.value = C),
        "is-link": w.value && p($),
        onClick: je
      }), be({ _: 2 }, [
        ve(o.$slots, (C, X, de) => ({
          name: X,
          fn: H((me) => [
            !X.startsWith("cascader-") && !X.startsWith("popup-") ? ge(o.$slots, X, He(G({ key: 0 }, me)), void 0, !0) : ke("", !0)
          ])
        })),
        w.value ? {
          name: "right-icon",
          fn: H(() => [
            p(B) && p(A) ? (fe(), Ce(p(Je), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: Ke(Fe, ["stop"])
            })) : tt((fe(), Ce(p(Je), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: Me.value,
              name: Me.value
            }, null, 8, ["name"])), [
              [at, !p($)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["modelValue", "is-link"]),
      Ve(p(mt), G({
        ref_key: "VanPopupRef",
        ref: c,
        show: p(ie),
        "onUpdate:show": g[3] || (g[3] = (C) => ct(ie) ? ie.value = C : ie = C)
      }, it.value, {
        round: p(j),
        position: p(K)
      }), be({
        default: H(() => [
          Ve(p(Fa), G({
            ref_key: "VanCascaderRef",
            ref: T,
            class: "cascader",
            placeholder: p(I),
            onClose: Oe,
            onChange: Le,
            onFinish: De,
            closeable: !1,
            modelValue: p(F),
            "onUpdate:modelValue": g[2] || (g[2] = (C) => ct(F) ? F.value = C : F = C),
            "field-names": Te.value,
            options: pe.value
          }, ut.value), be({
            title: H(() => [
              Ge("div", {
                class: "van-picker__cancel",
                onClick: O
              }, xe(p(q) || o.$attrs.cancelButtonText || o.$attrs["cancel-button-text"] || "取消"), 1),
              Ge("div", Xa, xe(p(l) || o.$attrs.title), 1),
              Ge("div", {
                class: "van-picker__confirm",
                onClick: g[1] || (g[1] = (C) => qe(p(F)))
              }, xe(p(Z) || o.$attrs.confirmButtonText || o.$attrs["confirm-button-text"] || "确定"), 1)
            ]),
            _: 2
          }, [
            ve(Ue.value, (C, X, de) => ({
              name: X,
              fn: H((me) => [
                ge(o.$slots, C.originalName, G({ key: de }, me), void 0, !0)
              ])
            }))
          ]), 1040, ["placeholder", "modelValue", "field-names", "options"])
        ]),
        _: 2
      }, [
        ve(Ie.value, (C, X, de) => ({
          name: X,
          fn: H((me) => [
            ge(o.$slots, C.originalName, G({ key: de }, me), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ]));
  }
}), At = /* @__PURE__ */ pt(en, [["__scopeId", "data-v-ddd445b6"]]);
At.install = function(t, n = "Dict") {
  const i = At.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, At);
};
const tn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: At
}, Symbol.toStringTag, { value: "Module" })), an = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFun: (s, a) => s.map((d) => d[a.labelField]).join("/"),
    treeSetting: {}
  };
  return Object.assign(e, i), new Promise((s, a) => {
    const { treeSetting: d } = m.state.dictConfig, f = Object.assign(d, e.treeSetting), l = m.state.dictCodes;
    let u = [];
    if (!l || !l[n])
      if (m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes) {
        const D = setInterval(() => {
          if (!(m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes)) {
            if (clearInterval(D), u = m.state.dictCodes[n], !u) {
              a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
              return;
            }
            const y = u.find((j) => j[f.valueField] === t);
            s(y ? e.formatFun(ft(y[f.idField], u, f), f) : e.defaultVal);
          }
        }, 1e3);
      } else
        m.actions.getDictDataObj(n).then((D) => {
          if (u = D[n], !u) {
            a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
            return;
          }
          const y = u.find((j) => j[f.valueField] === t);
          s(y ? e.formatFun(ft(y[f.idField], u, f), f) : e.defaultVal);
        });
    else {
      u = l[n];
      const D = u.find((y) => y[f.valueField] === t);
      s(D ? e.formatFun(ft(D[f.idField], u, f), f) : e.defaultVal);
    }
  });
};
function Pt(t, n, i, e, s) {
  const a = [];
  for (let d = 0; d < t.length; d++) {
    const f = n.find((l) => l[s.valueField] === t[d]);
    f ? a.push(e(ft(f[s.idField], n, s), s)) : a.push(i);
  }
  return a;
}
const pa = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFunIn: (s, a) => s.map((d) => d[a.labelField]).join("/"),
    treeSetting: {},
    formatFunOut: (s) => s.join(","),
    spacer: ","
  };
  return Object.assign(e, i), new Promise((s, a) => {
    let d = [];
    Array.isArray(t) ? d = t : typeof t == "string" && (d = t.split(e.spacer));
    const { treeSetting: f } = m.state.dictConfig, l = Object.assign(f, e.treeSetting), u = m.state.dictCodes;
    let D = [];
    if (!u || !u[n])
      if (m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes) {
        const y = setInterval(() => {
          if (!(m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes)) {
            if (clearInterval(y), D = m.state.dictCodes[n], !D) {
              a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
              return;
            }
            const j = Pt(d, D, e.defaultVal, e.formatFunIn, l);
            s(j && j.length > 0 ? e.formatFunOut(j) : e.defaultVal);
          }
        }, 1e3);
      } else
        m.actions.getDictDataObj(n).then((y) => {
          if (D = y[n], !D) {
            a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
            return;
          }
          const j = Pt(d, D, e.defaultVal, e.formatFunIn, l);
          s(j && j.length > 0 ? e.formatFunOut(j) : e.defaultVal);
        });
    else {
      D = u[n];
      const y = Pt(d, D, e.defaultVal, e.formatFunIn, l);
      s(y && y.length > 0 ? e.formatFunOut(y) : e.defaultVal);
    }
  });
}, nn = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFun: (s, a) => s.map((d) => d[a.valueField]).join("/"),
    treeSetting: {}
  };
  return Object.assign(e, i), new Promise((s, a) => {
    const { treeSetting: d } = m.state.dictConfig, f = Object.assign(d, e.treeSetting), l = m.state.dictCodes;
    let u = [];
    if (!l || !l[n])
      if (m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes) {
        const D = setInterval(() => {
          if (!(m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes)) {
            if (clearInterval(D), u = m.state.dictCodes[n], !u) {
              a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
              return;
            }
            const y = u.find((j) => j[f.labelField] === t);
            s(y ? e.formatFun(gt(y[f.labelField], u, f), f) : e.defaultVal);
          }
        }, 1e3);
      } else
        m.actions.getDictDataObj(n).then((D) => {
          if (u = D[n], !u) {
            a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
            return;
          }
          const y = u.find((j) => j[f.labelField] === t);
          s(y ? e.formatFun(gt(y[f.labelField], u, f), f) : e.defaultVal);
        });
    else {
      u = l[n];
      const D = u.find((y) => y[f.labelField] === t);
      s(D ? e.formatFun(gt(D[f.labelField], u, f), f) : e.defaultVal);
    }
  });
};
function $t(t, n, i, e, s) {
  const a = [];
  for (let d = 0; d < t.length; d++) {
    const f = n.find((l) => l[s.labelField] === t[d]);
    f ? a.push(e(gt(f[s.labelField], n, s), s)) : a.push(i);
  }
  return a;
}
const rn = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFunIn: (s, a) => s.map((d) => d[a.valueField]).join("/"),
    treeSetting: {},
    formatFunOut: (s) => s.join(","),
    spacer: ","
  };
  return Object.assign(e, i), new Promise((s, a) => {
    let d = [];
    Array.isArray(t) ? d = t : typeof t == "string" && (d = t.split(e.spacer));
    const { treeSetting: f } = m.state.dictConfig, l = Object.assign(f, e.treeSetting), u = m.state.dictCodes;
    let D = [];
    if (!u || !u[n])
      if (m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes) {
        const y = setInterval(() => {
          if (!(m.state.isGettingDictTypes.includes(n) || m.state.isGettingAllDictTypes)) {
            if (clearInterval(y), D = m.state.dictCodes[n], !D) {
              a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
              return;
            }
            const j = $t(d, D, e.defaultVal, e.formatFunIn, l);
            s(j && j.length > 0 ? e.formatFunOut(j) : e.defaultVal);
          }
        }, 1e3);
      } else
        m.actions.getDictDataObj(n).then((y) => {
          if (D = y[n], !D) {
            a(`不存在类型为：${n} 的字典字段，请确认后再填写`);
            return;
          }
          const j = $t(d, D, e.defaultVal, e.formatFunIn, l);
          s(j && j.length > 0 ? e.formatFunOut(j) : e.defaultVal);
        });
    else {
      D = u[n];
      const y = $t(d, D, e.defaultVal, e.formatFunIn, l);
      s(y && y.length > 0 ? e.formatFunOut(y) : e.defaultVal);
    }
  });
}, _t = (t, n) => {
  let e = Object.assign({
    start: 0,
    end: 0,
    middle: 0,
    symbol: "*"
  }, n);
  if (e ? (e.start = Number(e.start), e.end = Number(e.end), e.middle = Number(e.middle)) : e = { start: 0, end: 0, symbol: "*" }, e.start < 0 || e.end < 0)
    return "";
  const s = t.length;
  if (e.start + e.end + e.middle > s)
    return t;
  let a = "";
  for (let l = 0; l < e.start && l < s; l++)
    a += t.charAt(l);
  let d = "";
  for (let l = s - 1; l >= 0 && l >= s - e.end; l--)
    d = t.charAt(l) + d;
  const f = e.symbol.repeat(Math.max(e.middle || s - e.start - e.end, 0));
  return a + f + d;
}, va = (t, n = "*") => {
  if (!t || typeof t != "string")
    return t;
  const i = [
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
  if (i.some(
    (s) => t.startsWith(s)
  ))
    return t.length <= 2 ? t : t.substring(0, 2) + (t.length > 2 ? n : "") + (t.length > 3 ? t.substring(3) : "");
  {
    if (t.length <= 1)
      return t;
    const s = t.substring(0, 2);
    return t.length >= 4 && !i.includes(s) && /^[\u4e00-\u9fa5]{2}$/.test(s) ? t.substring(0, 2) + (t.length > 2 ? n : "") + (t.length > 3 ? t.substring(3) : "") : t[0] + (t.length > 1 ? n : "") + (t.length > 2 ? t.substring(2) : "");
  }
};
function sn(t, n = "*", i = 2, e = 1) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t))
    return t;
  const [a, d] = t.split("@");
  return a.length <= i + e ? a[0] + n.repeat(a.length - 1) + "@" + d : a.substring(0, i) + n.repeat(a.length - i - e) + a.substring(a.length - e) + "@" + d;
}
const ma = (t, n = "*") => t ? _t(t, { start: 4, end: 4, symbol: n }) : "", ga = (t, n = "*") => t ? t.length !== 11 ? t : _t(String(t), { start: 3, end: 4, symbol: n }) : "", ha = (t, n = "*") => {
  if (!t)
    return "";
  const i = t.trim().split(/\s+/), e = i.length;
  let s = "";
  for (let a = 0; a < e; a++)
    /^[\u4e00-\u9fa5]+$/.test(i[a]) ? s += _t(i[a], { start: 1, symbol: n }) : s += _t(i[a], { start: 2, symbol: n }), a < e - 1 && (s += " ");
  return s;
}, ln = {
  mobile: ga,
  name: va,
  email: sn,
  address: ha,
  idCard: ma
}, bt = (t, n) => {
  if (typeof n == "string" && (n = {
    maskType: n
  }), n.maskType === "none")
    return t;
  const i = {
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
  if (Object.assign(i, n), !t)
    return i.defaultVal;
  if (i.maskType)
    return ln[i.maskType](t, i.symbol);
  const e = {
    start: Number(i.start),
    end: Number(i.end),
    middle: Number(i.middle),
    symbol: i.symbol
  };
  return _t(t, e);
}, Rt = /* @__PURE__ */ Object.assign({
  name: "DictCell"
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
      type: String,
      //缺省时展示
      default: ""
    }
  },
  setup(t, { expose: n }) {
    const i = t, { modelValue: e, dictType: s, showTreePath: a, dictOptions: d, dictTreeOptions: f, maskType: l, maskStart: u, maskMiddle: D, maskEnd: y, maskSymbol: j, dateFormat: K, defaultVal: $ } = Be(i);
    let A = k(null);
    const U = _(() => !!l.value || !!u.value || !!D.value || !!y.value), ne = async () => {
      if (!s.value)
        return;
      const L = await m.actions.getDictDataObj(s.value);
      [].concat(L[s.value]), a.value ? A.value = await pa(e.value, s.value, f.value) : A.value = await fa(e.value, s.value, d.value);
    }, x = async () => {
      if (U.value)
        if (l.value)
          if (Array.isArray(l.value)) {
            const L = {
              start: u.value || l.value[0] || 0,
              middle: D.value || l.value[1] || 0,
              end: y.value || l.value[2] || 0,
              symbol: j.value || l.value[3] || "*",
              defaultVal: $.value
            };
            A.value = bt(e.value, L);
          } else if (typeof l.value == "object") {
            const L = {
              start: u.value || 0,
              middle: D.value || 0,
              end: y.value || 0,
              symbol: j.value || "*",
              defaultVal: $.value
            }, ue = Object.assign(L, l.value);
            A.value = bt(e.value, ue);
          } else {
            if (!["mobile", "address", "idCard", "name", "email", "none"].includes(l.value)) {
              console.error("maskType参数错误");
              return;
            }
            A.value = bt(e.value, l.value);
          }
        else {
          const L = {
            start: u.value || 0,
            middle: D.value || 0,
            end: y.value || 0,
            symbol: j.value || "*",
            defaultVal: $.value
          };
          A.value = bt(e.value, L);
        }
    }, ee = async () => {
      K.value && (A.value = ye(e.value, K.value, $.value));
    }, le = _(() => m.state.isGettingAllDictTypes), oe = _(() => m.state.isGettingDictTypes);
    ce(oe, (L) => {
      s.value && !L.includes(s.value) && ne();
    }), ce(le, (L) => {
      s.value && !L && ne();
    }), ce(e, () => {
      I();
    });
    const I = async () => {
      s.value ? ne() : U.value ? x() : K.value ? ee() : A.value = e.value || $.value;
    };
    ot(() => {
      I();
    });
    const q = k(null);
    return n({ getVanCellRef: () => q.value }), (L, ue) => (fe(), Ce(p(Qt), G({
      class: "van-cell-dict",
      ref_key: "VanCellRef",
      ref: q
    }, L.$attrs, { value: p(A) }), be({ _: 2 }, [
      ve(L.$slots, (N, P, R) => ({
        name: P,
        fn: H((se) => [
          ge(L.$slots, P, G({ key: R }, se))
        ])
      }))
    ]), 1040, ["value"]));
  }
});
Rt.install = function(t, n = "Dict") {
  const i = Rt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Rt);
};
const on = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rt
}, Symbol.toStringTag, { value: "Module" })), Et = /* @__PURE__ */ Object.assign({
  name: "DictCheckbox"
}, {
  __name: "index",
  props: {
    checkboxGroupDirection: {
      type: String,
      validate(t) {
        return ["horizontal", "vertical"].includes(t);
      },
      default: "horizontal"
    },
    checkboxGroupShape: {
      type: String,
      validate(t) {
        return ["square", "round"].includes(t);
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
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = et(), a = i, d = t, { checkboxGroupDirection: f, checkboxGroupShape: l, data: u, format: D, keyValue: y, dictType: j, modelValue: K, disabledObj: $, filterDataFun: A, disabledDataFun: U } = Be(d);
    let ne = k([]), x = k("");
    const ee = st({ list: [] }), le = lt(m.state.dictConfig), { parent: oe } = nt(rt), I = (B) => {
      if (Pe(e[B]))
        return e[B];
      if (oe && Pe(oe.props[B]))
        return oe.props[B];
    }, q = (B) => {
      ee.list = JSON.parse(JSON.stringify(B)), ee.list.length > 0 && ee.list[0][D.value.value] ? ee.list = ee.list.map((V) => ({
        [le.format.value]: V[D.value.value],
        [le.format.label]: V[D.value.label],
        [le.format.disabled]: V[D.value.disabled],
        ...V
      })) : ee.list = ee.list.map((V) => ({
        [le.format.value]: V,
        [le.format.label]: V
      }));
    }, Z = _(() => m.state.isGettingAllDictTypes), L = _(() => m.state.isGettingDictTypes), ue = _(() => {
      const B = !!I("disabled"), V = !!I("readonly");
      return !(B || V);
    });
    ce(L, (B) => {
      !B.includes(j.value) && !(u != null && u.value) && P();
    }), ce(Z, (B) => {
      !B && !(u != null && u.value) && P();
    }), ce(() => K, (B) => {
      ne.value = B.value;
    }, {
      immediate: !0,
      deep: !0
    }), ce(ne, (B, V) => {
      B !== V && a("update:modelValue", B);
    }), ce(u, (B) => {
      B && q(B);
    }, {
      immediate: !0
      // 首次执行
    });
    const N = () => {
      if (!y.value) {
        a("dictChange", ne.value);
        return;
      }
      a(
        "dictChange",
        ee.list.filter((B) => ne.value.includes(B[le.format.value]))
      );
    }, P = async () => {
      if (!j.value || u.value && u.value.length >= 0)
        return;
      let B = [];
      if (typeof j.value == "object") {
        x.value = j.value.type;
        const V = await m.actions.getDictDataObj(x.value);
        B = [].concat(V[x.value]);
        const {
          filters: J,
          filterType: ae = le.format.value,
          reverse: he = !1
        } = j.value, Se = typeof J == "string" ? J.split(",") : J;
        he ? B = B.filter((De) => !Se.includes(De[ae])) : B = B.filter((De) => Se.includes(De[ae]));
      } else {
        x.value = j.value;
        const V = await m.actions.getDictDataObj(x.value);
        B = [].concat(V[x.value]);
      }
      if (A.value && (B = A.value(B)), U.value)
        B = B.map((V) => ({
          ...V,
          [le.format.disabled]: U.value(V)
        }));
      else if ($.value) {
        const {
          disabledValues: V,
          disabledType: J = le.format.value,
          reverse: ae = !1
        } = $.value, he = typeof V == "string" ? V.split(",") : V;
        ae ? B = B.map((Se) => {
          const De = JSON.parse(JSON.stringify(Se));
          return De[le.format.disabled] = !he.includes(De[J]) || De[le.format.disabled], De;
        }) : B = B.map((Se) => {
          const De = JSON.parse(JSON.stringify(Se));
          return De[le.format.disabled] = he.includes(De[J]) || De[le.format.disabled], De;
        });
      }
      ee.list = B;
    };
    ot(() => {
      u != null && u.value || P();
    });
    const R = _(() => {
      const B = {};
      return Object.entries(e).forEach(([V, J]) => {
        !V.startsWith("checkbox-") && !V.startsWith("onCheckbox") && (B[V] = J);
      }), B;
    }), se = _(() => {
      const B = {};
      return Object.entries(e).forEach(([V, J]) => {
        if (V.startsWith("checkbox-group-")) {
          const ae = V.replace("checkbox-group-", "");
          B[ae] = J;
        }
        if (V.startsWith("onCheckboxGroup")) {
          const ae = V.replace("CheckboxGroup", "");
          B[ae] = J;
        }
      }), B;
    }), te = _(() => {
      const B = {};
      return Object.entries(e).forEach(([V, J]) => {
        if (V.startsWith("checkbox-") && !V.startsWith("checkbox-group-")) {
          const ae = V.replace("checkbox-", "");
          B[ae] = J;
        }
        if (V.startsWith("onCheckbox") && !V.startsWith("onCheckboxGroup")) {
          const ae = V.replace("Checkbox", "");
          B[ae] = J;
        }
      }), B;
    }), re = _(() => {
      const B = {};
      return Object.entries(s).forEach(([V, J]) => {
        if (V.startsWith("checkbox-") && !V.startsWith("checkbox-group-")) {
          const ae = V.replace("checkbox-", "");
          B[ae] = {
            originalName: V,
            slotContent: J
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), B;
    }), M = k(null), F = () => M.value, E = k(null), b = () => E.value, z = k([]);
    return n({ getVanFieldRef: F, getVanCheckboxGroupRef: b, getVanCheckboxRefs: () => z.value }), (B, V) => (fe(), Ce(p(Xe), G({
      ref_key: "VanFieldRef",
      ref: M,
      class: "van-checkbox-dict van-cell-dict"
    }, R.value), be({
      input: H(() => [
        Ve(p(ca), G({
          ref_key: "VanCheckboxGroupRef",
          ref: E,
          modelValue: p(ne),
          "onUpdate:modelValue": V[0] || (V[0] = (J) => ct(ne) ? ne.value = J : ne = J),
          shape: p(l),
          disabled: !ue.value
        }, se.value, {
          onChange: N,
          direction: p(f)
        }), {
          default: H(() => [
            (fe(!0), we(Ct, null, ve(ee.list, (J, ae) => (fe(), Ce(p(da), G({
              ref_for: !0,
              ref: (he) => {
                he && (z.value[ae] = he);
              }
            }, te.value, {
              disabled: J[p(le).format.disabled],
              name: J[p(le).format.value],
              key: J[p(le).format.value],
              label: J[p(le).format.value]
            }), be({
              default: H(() => [
                Ht(xe(J[p(le).format.label]), 1)
              ]),
              _: 2
            }, [
              ve(re.value, (he, Se, De) => ({
                name: Se,
                fn: H((Oe) => [
                  ge(B.$slots, he.originalName, G({ key: De }, Oe))
                ])
              }))
            ]), 1040, ["disabled", "name", "label"]))), 128))
          ]),
          _: 3
        }, 16, ["modelValue", "shape", "disabled", "direction"])
      ]),
      _: 2
    }, [
      ve(B.$slots, (J, ae, he) => ({
        name: ae,
        fn: H((Se) => [
          ae.startsWith("checkbox-") ? ke("", !0) : ge(B.$slots, ae, He(G({ key: 0 }, Se)))
        ])
      }))
    ]), 1040));
  }
});
Et.install = function(t, n = "Dict") {
  const i = Et.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Et);
};
const un = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Et
}, Symbol.toStringTag, { value: "Module" })), cn = { class: "van-date-picker-dict van-cell-dict van-cell vue3-vant4-dict-pd-0" }, dn = { class: "confirm-text" }, fn = /* @__PURE__ */ Object.assign({
  name: "DictDate"
}, {
  __name: "index",
  props: {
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
      validator(t) {
        return ["top", "bottom", "left", "right", "center"].includes(t);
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
      validate(t) {
        let n = ["year", "month", "day"];
        return t.some((i) => !n.includes(i));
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
      type: String,
      default: ""
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "forever", "date-picker-cancel", "dictChange", "date-picker-confirm"],
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = et(), a = i, d = k(""), f = k(!1), l = k(""), u = k([]);
    let D = k(!1);
    const y = t, { inheritClass: j, sameInput: K, datePickerConfirmButtonText: $, datePickerCancelButtonText: A, datePickerTitle: U, spacer: ne, popupRound: x, popupPosition: ee, showArrow: le, clearable: oe, datePickerColumnsType: I, foreverLabel: q, foreverValue: Z, showForever: L, format: ue, valueFormat: N, defaultVal: P, modelValue: R } = Be(y), { parent: se } = nt(rt), te = (O) => {
      if (Pe(e[O]))
        return e[O];
      if (se && Pe(se.props[O]))
        return se.props[O];
    }, re = (O) => {
      if (O.length === 0) {
        d.value = l.value = P.value;
        return;
      }
      const { dateFormatVal: Y, resultDate: S } = M(O);
      d.value = ye(S, Y, P.value), K.value ? l.value = d.value : N.value ? l.value = ye(S, N.value, P.value) : l.value = new Date(S);
    }, M = (O) => {
      const Y = (/* @__PURE__ */ new Date()).getFullYear().toString(), S = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), w = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), Q = {
        year: Y,
        month: S,
        day: w
      };
      let pe = [];
      const Te = {
        year: "yyyy",
        month: "MM",
        day: "dd"
      };
      I.value.forEach((Me, We) => {
        Q[Me] = O && O[We] || Q[Me], pe.push(Te[Me]);
      });
      const je = ue.value || pe.join(ne.value), Fe = `${Q.year}/${Q.month}/${Q.day}`;
      return { dateFormatVal: je, resultDate: Fe };
    }, F = async (O) => {
      if (O === Z.value) {
        u.value = [], d.value = q.value;
        return;
      }
      if (!O || O === P.value) {
        u.value = [], d.value = P.value;
        return;
      }
      const { dateFormatVal: Y } = M(), S = K.value ? O : ye(O, Y, P.value), w = [];
      if (I.value.forEach((Q, pe) => {
        if (Q === "year") {
          const Te = Y.indexOf("yyyy");
          w.push(S.substr(Te, 4));
        }
        if (Q === "month") {
          const Te = Y.indexOf("MM");
          w.push(S.substr(Te, 2));
        }
        if (Q === "day") {
          const Te = Y.indexOf("dd");
          w.push(S.substr(Te, 2));
        }
      }), u.value = w, K.value)
        d.value = O;
      else {
        const { dateFormatVal: Q, resultDate: pe } = M(w);
        d.value = ye(pe, Q, P.value);
      }
    }, E = _(() => {
      const O = !!te("disabled"), Y = !!te("readonly");
      return !(O || Y);
    });
    ce(() => R, (O) => {
      l.value = O.value, F(O.value);
    }, {
      immediate: !0,
      deep: !0
    }), ce(l, (O, Y) => {
      O !== Y && a("update:modelValue", O);
    }), ce(f, async (O) => {
      O || (D.value = !0, Re.value.confirm()), await Ae(), F(l.value);
    });
    const b = () => {
      E.value && (f.value = !0);
    }, z = async (O) => {
      if (D.value) {
        D.value = !1;
        return;
      }
      re(O.selectedValues), f.value = !1, setTimeout(() => {
        a("dictChange", l.value), a("date-picker-confirm", O);
      }, 0);
    }, ie = () => {
      f.value = !1, a("date-picker-cancel");
    }, B = async () => {
      l.value = Z.value, d.value = q.value, f.value = !1, u.value = [], await Ae(), setTimeout(() => {
        a("dictChange", l.value), a("forever", Z.value);
      }, 0);
    }, V = async () => {
      l.value = "", await Ae(), a("dictChange", "");
    }, J = _(() => {
      const O = e.arrowDirection || e["arrow-direction"];
      return O ? `arrow-${O}` : "arrow";
    }), ae = _(() => {
      const O = {};
      return Object.entries(s).forEach(([Y, S]) => {
        if (Y.startsWith("date-picker-")) {
          const w = Y.replace("date-picker-", "");
          O[w] = {
            originalName: Y,
            slotContent: S
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), O;
    }), he = _(() => {
      const O = {};
      return Object.entries(s).forEach(([Y, S]) => {
        if (Y.startsWith("popup-")) {
          const w = Y.replace("popup-", "");
          O[w] = {
            originalName: Y,
            slotContent: S
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), O;
    }), Se = _(() => {
      const O = {};
      return Object.entries(e).forEach(([Y, S]) => {
        if (Y.startsWith("date-picker-")) {
          const w = Y.replace("date-picker-", "");
          O[w] = S;
        }
        if (Y.startsWith("onDatePicker")) {
          const w = Y.replace("DatePicker", "");
          O[w] = S;
        }
      }), O;
    }), De = _(() => {
      const O = {};
      return Object.entries(e).forEach(([Y, S]) => {
        if (Y.startsWith("popup-")) {
          const w = Y.replace("popup-", "");
          O[w] = S;
        }
        if (Y.startsWith("onPopup")) {
          const w = Y.replace("Popup", "");
          O[w] = S;
        }
      }), O;
    }), Oe = _(() => {
      const O = {};
      return Object.entries(e).forEach(([Y, S]) => {
        !Y.startsWith("date-picker-") && !Y.startsWith("onDatePicker") && !Y.startsWith("popup-") && !Y.startsWith("onPopup") && (j.value ? O[Y] = S : Y !== "class" && (Y === "field-class" ? O.class = S : O[Y] = S));
      }), O;
    }), Le = k(null), Ye = () => Le.value, Ee = k(null), ze = () => Ee.value, Re = k(null);
    return n({ getVanFieldRef: Ye, getVanPopupRef: ze, getVanDatePickerRef: () => Re.value }), (O, Y) => (fe(), we("div", cn, [
      Ve(p(Xe), G({
        ref_key: "VanFieldRef",
        ref: Le
      }, Oe.value, {
        readonly: "",
        "is-link": E.value && p(le),
        modelValue: d.value,
        "onUpdate:modelValue": Y[0] || (Y[0] = (S) => d.value = S),
        onClick: b
      }), be({ _: 2 }, [
        ve(O.$slots, (S, w, Q) => ({
          name: w,
          fn: H((pe) => [
            !w.startsWith("popup-") && !w.startsWith("date-picker-") ? ge(O.$slots, w, G({ key: Q }, pe), void 0, !0) : ke("", !0)
          ])
        })),
        E.value ? {
          name: "right-icon",
          fn: H(() => [
            l.value && p(oe) ? (fe(), Ce(p(Je), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: Ke(V, ["stop"])
            })) : tt((fe(), Ce(p(Je), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: J.value,
              name: J.value
            }, null, 8, ["name"])), [
              [at, !p(le)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["is-link", "modelValue"]),
      Ve(p(mt), G({
        ref_key: "VanPopupRef",
        ref: Ee,
        show: f.value,
        "onUpdate:show": Y[2] || (Y[2] = (S) => f.value = S)
      }, De.value, {
        round: p(x),
        position: p(ee)
      }), be({
        default: H(() => [
          Ve(p(zt), G({
            ref_key: "VanDatePickerRef",
            ref: Re,
            modelValue: u.value,
            "onUpdate:modelValue": Y[1] || (Y[1] = (S) => u.value = S)
          }, Se.value, {
            columnsType: p(I),
            title: p(U) || O.$attrs.title,
            cancelButtonText: p(A) || O.$attrs.cancelButtonText || O.$attrs["cancel-button-text"] || "取消",
            onCancel: ie,
            onConfirm: z
          }), be({
            confirm: H(() => [
              p(L) ? (fe(), we("div", {
                key: 0,
                class: "forever-select",
                onClick: Ke(B, ["stop"])
              }, [
                Ge("span", null, xe(p(q)), 1)
              ])) : ke("", !0),
              Ge("div", dn, [
                Ge("span", null, xe(p($) || O.$attrs.confirmButtonText || O.$attrs["confirm-button-text"] || "确定"), 1)
              ])
            ]),
            _: 2
          }, [
            ve(ae.value, (S, w, Q) => ({
              name: w,
              fn: H((pe) => [
                ge(O.$slots, S.originalName, G({ key: Q }, pe), void 0, !0)
              ])
            }))
          ]), 1040, ["modelValue", "columnsType", "title", "cancelButtonText"])
        ]),
        _: 2
      }, [
        ve(he.value, (S, w, Q) => ({
          name: w,
          fn: H((pe) => [
            ge(O.$slots, S.originalName, G({ key: Q }, pe), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ]));
  }
}), yt = /* @__PURE__ */ pt(fn, [["__scopeId", "data-v-87bc012e"]]);
yt.install = function(t, n = "Dict") {
  const i = yt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, yt);
};
const pn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yt
}, Symbol.toStringTag, { value: "Module" })), vn = { class: "van-time-picker-dict van-cell-dict van-cell vue3-vant4-dict-pd-0" }, mn = { class: "confirm-text" }, gn = /* @__PURE__ */ Object.assign({
  name: "DictTime"
}, {
  __name: "index",
  props: {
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
      validator(t) {
        return ["top", "bottom", "left", "right", "center"].includes(t);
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
      validate(t) {
        let n = ["hour", "minute", "second"];
        return t.some((i) => !n.includes(i));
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
      type: String,
      default: ""
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "forever", "time-picker-cancel", "dictChange", "time-picker-confirm"],
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = et(), a = i, d = k(""), f = k(!1), l = k(""), u = k([]);
    let D = k(!1);
    const y = t, { inheritClass: j, sameInput: K, timePickerConfirmButtonText: $, timePickerCancelButtonText: A, timePickerTitle: U, spacer: ne, popupRound: x, popupPosition: ee, showArrow: le, clearable: oe, timePickerColumnsType: I, foreverLabel: q, foreverValue: Z, showForever: L, format: ue, valueFormat: N, defaultVal: P, modelValue: R } = Be(y), { parent: se } = nt(rt), te = (O) => {
      if (Pe(e[O]))
        return e[O];
      if (se && Pe(se.props[O]))
        return se.props[O];
    }, re = (O) => {
      if (O.length === 0) {
        d.value = l.value = P.value;
        return;
      }
      const { timeFormatVal: Y, resultDate: S } = M(O);
      d.value = ye(S, Y, P.value), K.value ? l.value = d.value : N.value ? l.value = ye(S, N.value, P.value) : l.value = new Date(S);
    }, M = (O) => {
      const Y = (/* @__PURE__ */ new Date()).getFullYear().toString(), S = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), w = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), Q = {
        year: Y,
        month: S,
        day: w,
        hour: "00",
        minute: "00",
        second: "00"
      };
      let pe = [];
      const Te = {
        hour: "hh",
        minute: "mm",
        second: "ss"
      };
      I.value.forEach((Me, We) => {
        Q[Me] = O && O[We] || Q[Me], pe.push(Te[Me]);
      });
      const je = ue.value || pe.join(ne.value), Fe = `${Q.year}/${Q.month}/${Q.day} ${Q.hour}:${Q.minute}:${Q.second}`;
      return { timeFormatVal: je, resultDate: Fe };
    }, F = async (O) => {
      if (O === Z.value) {
        u.value = [], d.value = q.value;
        return;
      }
      if (!O || O === P.value) {
        u.value = [], d.value = P.value;
        return;
      }
      const { timeFormatVal: Y } = M(), S = K.value ? O : ye(O, Y, P.value), w = [];
      if (I.value.forEach((Q, pe) => {
        if (Q === "hour") {
          const Te = Y.indexOf("hh");
          w.push(S.substr(Te, 2));
        }
        if (Q === "minute") {
          const Te = Y.indexOf("mm");
          w.push(S.substr(Te, 2));
        }
        if (Q === "second") {
          const Te = Y.indexOf("ss");
          w.push(S.substr(Te, 2));
        }
      }), u.value = w, K.value)
        d.value = O;
      else {
        const { timeFormatVal: Q, resultDate: pe } = M(w);
        d.value = ye(pe, Q, P.value);
      }
    }, E = _(() => {
      const O = !!te("disabled"), Y = !!te("readonly");
      return !(O || Y);
    });
    ce(() => R, (O) => {
      l.value = O.value, F(O.value);
    }, {
      immediate: !0,
      deep: !0
    }), ce(l, (O, Y) => {
      O !== Y && a("update:modelValue", O);
    }), ce(f, async (O) => {
      O || (D.value = !0, Re.value.confirm()), await Ae(), F(l.value);
    });
    const b = () => {
      E.value && (f.value = !0);
    }, z = async (O) => {
      if (D.value) {
        D.value = !1;
        return;
      }
      re(O.selectedValues), f.value = !1, setTimeout(() => {
        a("dictChange", l.value), a("time-picker-confirm", O);
      }, 0);
    }, ie = () => {
      f.value = !1, a("time-picker-cancel");
    }, B = async () => {
      l.value = Z.value, d.value = q.value, f.value = !1, u.value = [], await Ae(), setTimeout(() => {
        a("dictChange", l.value), a("forever", Z.value);
      }, 0);
    }, V = async () => {
      l.value = "", await Ae(), a("dictChange", "");
    }, J = _(() => {
      const O = e.arrowDirection || e["arrow-direction"];
      return O ? `arrow-${O}` : "arrow";
    }), ae = _(() => {
      const O = {};
      return Object.entries(s).forEach(([Y, S]) => {
        if (Y.startsWith("time-picker-")) {
          const w = Y.replace("time-picker-", "");
          O[w] = {
            originalName: Y,
            slotContent: S
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), O;
    }), he = _(() => {
      const O = {};
      return Object.entries(s).forEach(([Y, S]) => {
        if (Y.startsWith("popup-")) {
          const w = Y.replace("popup-", "");
          O[w] = {
            originalName: Y,
            slotContent: S
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), O;
    }), Se = _(() => {
      const O = {};
      return Object.entries(e).forEach(([Y, S]) => {
        if (Y.startsWith("time-picker-")) {
          const w = Y.replace("time-picker-", "");
          O[w] = S;
        }
        if (Y.startsWith("onTimePicker")) {
          const w = Y.replace("TimePicker", "");
          O[w] = S;
        }
      }), O;
    }), De = _(() => {
      const O = {};
      return Object.entries(e).forEach(([Y, S]) => {
        if (Y.startsWith("popup-")) {
          const w = Y.replace("popup-", "");
          O[w] = S;
        }
        if (Y.startsWith("onPopup")) {
          const w = Y.replace("Popup", "");
          O[w] = S;
        }
      }), O;
    }), Oe = _(() => {
      const O = {};
      return Object.entries(e).forEach(([Y, S]) => {
        !Y.startsWith("time-picker-") && !Y.startsWith("onTimePicker") && !Y.startsWith("popup-") && !Y.startsWith("onPopup") && (j.value ? O[Y] = S : Y !== "class" && (Y === "field-class" ? O.class = S : O[Y] = S));
      }), O;
    }), Le = k(null), Ye = () => Le.value, Ee = k(null), ze = () => Ee.value, Re = k(null);
    return n({ getVanFieldRef: Ye, getVanPopupRef: ze, getVanTimePickerRef: () => Re.value }), (O, Y) => (fe(), we("div", vn, [
      Ve(p(Xe), G({
        ref_key: "VanFieldRef",
        ref: Le
      }, Oe.value, {
        readonly: "",
        "is-link": E.value && p(le),
        modelValue: d.value,
        "onUpdate:modelValue": Y[0] || (Y[0] = (S) => d.value = S),
        onClick: b
      }), be({ _: 2 }, [
        ve(O.$slots, (S, w, Q) => ({
          name: w,
          fn: H((pe) => [
            !w.startsWith("popup-") && !w.startsWith("time-picker-") ? ge(O.$slots, w, G({ key: Q }, pe), void 0, !0) : ke("", !0)
          ])
        })),
        E.value ? {
          name: "right-icon",
          fn: H(() => [
            l.value && p(oe) ? (fe(), Ce(p(Je), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: Ke(V, ["stop"])
            })) : tt((fe(), Ce(p(Je), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: J.value,
              name: J.value
            }, null, 8, ["name"])), [
              [at, !p(le)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["is-link", "modelValue"]),
      Ve(p(mt), G({
        ref_key: "VanPopupRef",
        ref: Ee,
        show: f.value,
        "onUpdate:show": Y[2] || (Y[2] = (S) => f.value = S)
      }, De.value, {
        round: p(x),
        position: p(ee)
      }), be({
        default: H(() => [
          Ve(p(qt), G({
            ref_key: "VanTimePickerRef",
            ref: Re,
            modelValue: u.value,
            "onUpdate:modelValue": Y[1] || (Y[1] = (S) => u.value = S)
          }, Se.value, {
            columnsType: p(I),
            title: p(U) || O.$attrs.title,
            cancelButtonText: p(A) || O.$attrs.cancelButtonText || O.$attrs["cancel-button-text"] || "取消",
            onCancel: ie,
            onConfirm: z
          }), be({
            confirm: H(() => [
              p(L) ? (fe(), we("div", {
                key: 0,
                class: "forever-select",
                onClick: Ke(B, ["stop"])
              }, [
                Ge("span", null, xe(p(q)), 1)
              ])) : ke("", !0),
              Ge("div", mn, [
                Ge("span", null, xe(p($) || O.$attrs.confirmButtonText || O.$attrs["confirm-button-text"] || "确定"), 1)
              ])
            ]),
            _: 2
          }, [
            ve(ae.value, (S, w, Q) => ({
              name: w,
              fn: H((pe) => [
                ge(O.$slots, S.originalName, G({ key: Q }, pe), void 0, !0)
              ])
            }))
          ]), 1040, ["modelValue", "columnsType", "title", "cancelButtonText"])
        ]),
        _: 2
      }, [
        ve(he.value, (S, w, Q) => ({
          name: w,
          fn: H((pe) => [
            ge(O.$slots, S.originalName, G({ key: Q }, pe), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ]));
  }
}), Dt = /* @__PURE__ */ pt(gn, [["__scopeId", "data-v-85c84ef7"]]), hn = { class: "van-datetime-picker-dict van-cell-dict van-cell vue3-vant4-dict-pd-0" }, bn = {
  key: 2,
  class: "confirm-text"
}, yn = /* @__PURE__ */ Object.assign({
  name: "DictDatetime"
}, {
  __name: "index",
  props: {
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
      validator(t) {
        return ["top", "bottom", "left", "right", "center"].includes(t);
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
      validate(t) {
        let n = ["hour", "minute", "second"];
        return t.some((i) => !n.includes(i));
      }
    },
    datePickerColumnsType: {
      type: Array,
      default: ["year", "month", "day"],
      validate(t) {
        let n = ["year", "month", "day"];
        return t.some((i) => !n.includes(i));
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
      type: String,
      default: ""
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "forever", "picker-group-cancel", "dictChange", "picker-group-confirm"],
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = et(), a = i, d = k(""), f = k(!1), l = k(""), u = k([]), D = k([]), y = k(0), j = t, { inheritClass: K, sameInput: $, valueFormat: A, pickerGroupConfirmButtonText: U, pickerGroupCancelButtonText: ne, pickerGroupNextStepText: x, pickerGroupTitle: ee, dateSpacer: le, timeSpacer: oe, popupRound: I, popupPosition: q, showArrow: Z, clearable: L, timePickerColumnsType: ue, datePickerColumnsType: N, foreverLabel: P, foreverValue: R, showForever: se, dateFormat: te, timeFormat: re, formatSpacer: M, format: F, defaultVal: E, modelValue: b } = Be(j), { parent: z } = nt(rt), ie = (h) => {
      if (Pe(e[h]))
        return e[h];
      if (z && Pe(z.props[h]))
        return z.props[h];
    }, B = async (h) => {
      if (h === R.value)
        return u.value = [], P.value;
      if (!h || h === E.value)
        return D.value = [], E.value;
      const { timeFormatVal: T } = V(), v = ($.value ? h : await ye(h, "yyyy/MM/dd " + T, E.value)).split(" ")[1], o = [];
      ue.value.forEach((C, X) => {
        if (C === "hour") {
          const de = T.indexOf("hh");
          o.push(v.substr(de, 2));
        }
        if (C === "minute") {
          const de = T.indexOf("mm");
          o.push(v.substr(de, 2));
        }
        if (C === "second") {
          const de = T.indexOf("ss");
          o.push(v.substr(de, 2));
        }
      }), D.value = o;
      let g = v;
      if ($.value) {
        const { timeFormatVal: C, resultDate: X } = V(o);
        g = await ye(X, C, E.value);
      }
      return g;
    }, V = (h) => {
      const T = (/* @__PURE__ */ new Date()).getFullYear().toString(), r = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), c = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), v = {
        year: T,
        month: r,
        day: c,
        hour: "00",
        minute: "00",
        second: "00"
      };
      let o = [];
      const g = {
        hour: "hh",
        minute: "mm",
        second: "ss"
      };
      ue.value.forEach((de, me) => {
        v[de] = h && h[me] || v[de], o.push(g[de]);
      });
      let C = "";
      F.value ? C = (Array.isArray(F.value) ? F.value : F.value.split(M.value))[1] : C = re.value || o.join(oe.value);
      const X = `${v.year}/${v.month}/${v.day} ${v.hour}:${v.minute}:${v.second}`;
      return { timeFormatVal: C, resultDate: X };
    }, J = async (h) => {
      if (h === R.value)
        return u.value = [], d.value = P.value, P.value;
      if (!h || h === E.value)
        return u.value = [], d.value = E.value, E.value;
      const { dateFormatVal: T } = ae(), v = ($.value ? h : await ye(h, T + " hh:mm:ss", E.value)).split(" ")[0], o = [];
      N.value.forEach((C, X) => {
        if (C === "year") {
          const de = T.indexOf("yyyy");
          o.push(v.substr(de, 4));
        }
        if (C === "month") {
          const de = T.indexOf("MM");
          o.push(v.substr(de, 2));
        }
        if (C === "day") {
          const de = T.indexOf("dd");
          o.push(v.substr(de, 2));
        }
      }), u.value = o;
      let g = v;
      if ($.value) {
        const { dateFormatVal: C, resultDate: X } = ae(o);
        g = await ye(X, C, E.value);
      }
      return g;
    }, ae = (h) => {
      const T = (/* @__PURE__ */ new Date()).getFullYear().toString(), r = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), c = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), v = {
        year: T,
        month: r,
        day: c
      };
      let o = [];
      const g = {
        year: "yyyy",
        month: "MM",
        day: "dd"
      };
      N.value.forEach((de, me) => {
        v[de] = h && h[me] || v[de], o.push(g[de]);
      });
      let C = "";
      F.value ? C = (Array.isArray(F.value) ? F.value : F.value.split(M.value))[0] : C = te.value || o.join(le.value);
      const X = `${v.year}/${v.month}/${v.day}`;
      return { dateFormatVal: C, resultDate: X };
    }, he = _(() => {
      const h = !!ie("disabled"), T = !!ie("readonly");
      return !(h || T);
    });
    ce(() => b, async (h) => {
      l.value = h.value;
      const T = await J(h.value), r = await B(h.value);
      T === E.value || r === E.value || T === P.value || r === P.value ? d.value = T : d.value = T + " " + r;
    }, {
      immediate: !0,
      deep: !0
    }), ce(l, (h, T) => {
      h !== T && a("update:modelValue", h);
    }), ce(f, async (h) => {
      await Ae(), h || (y.value = 0, We.value && We.value.confirm(), Ie.value && Ie.value.confirm());
      const T = await J(l.value), r = await B(l.value);
      T === E.value || r === E.value || T === P.value || r === P.value ? d.value = T : d.value = T + " " + r;
    }), ce(y, (h, T) => {
      T === 0 && We.value && We.value.confirm(), T === 1 && Ie.value && Ie.value.confirm();
    });
    const Se = () => {
      he.value && (f.value = !0);
    }, De = async (h) => {
      const { dateFormatVal: T, resultDate: r } = ae(h[0].selectedValues), { timeFormatVal: c, resultDate: v } = V(h[1].selectedValues), o = await ye(r, T, E.value), g = await ye(v, c, E.value);
      if ($.value)
        l.value = o + " " + g;
      else {
        const C = r.split(" ")[0], X = v.split(" ")[1], de = C + " " + X;
        A.value ? l.value = await ye(de, A.value, E.value) : l.value = new Date(de);
      }
      f.value = !1, setTimeout(() => {
        a("dictChange", l.value), a("picker-group-confirm", h);
      }, 0);
    }, Oe = () => {
      f.value = !1, a("picker-group-cancel");
    }, Le = async () => {
      l.value = R.value, d.value = P.value, f.value = !1, u.value = [], D.value = [], await Ae(), setTimeout(() => {
        a("dictChange", l.value), a("forever", R.value);
      }, 0);
    }, Ye = async () => {
      l.value = "", await Ae(), a("dictChange", "");
    }, Ee = _(() => {
      const h = e.arrowDirection || e["arrow-direction"];
      return h ? `arrow-${h}` : "arrow";
    }), ze = _(() => {
      const h = {};
      return Object.entries(s).forEach(([T, r]) => {
        if (T.startsWith("time-picker-")) {
          const c = T.replace("time-picker-", "");
          h[c] = {
            originalName: T,
            slotContent: r
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), h;
    }), Re = _(() => {
      const h = {};
      return Object.entries(s).forEach(([T, r]) => {
        if (T.startsWith("picker-group-")) {
          const c = T.replace("picker-group-", "");
          h[c] = {
            originalName: T,
            slotContent: r
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), h;
    }), qe = _(() => {
      const h = {};
      return Object.entries(s).forEach(([T, r]) => {
        if (T.startsWith("date-picker-")) {
          const c = T.replace("date-picker-", "");
          h[c] = {
            originalName: T,
            slotContent: r
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), h;
    }), O = _(() => {
      const h = {};
      return Object.entries(s).forEach(([T, r]) => {
        if (T.startsWith("popup-")) {
          const c = T.replace("popup-", "");
          h[c] = {
            originalName: T,
            slotContent: r
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), h;
    }), Y = _(() => {
      const h = {};
      return Object.entries(e).forEach(([T, r]) => {
        if (T.startsWith("time-picker-")) {
          const c = T.replace("time-picker-", "");
          h[c] = r;
        }
        if (T.startsWith("onTimePicker")) {
          const c = T.replace("TimePicker", "");
          h[c] = r;
        }
      }), h;
    }), S = _(() => {
      const h = {};
      return Object.entries(e).forEach(([T, r]) => {
        if (T.startsWith("picker-group-")) {
          const c = T.replace("picker-group-", "");
          h[c] = r;
        }
        if (T.startsWith("onPickerGroup")) {
          const c = T.replace("PickerGroup", "");
          h[c] = r;
        }
      }), h;
    }), w = _(() => {
      const h = {};
      return Object.entries(e).forEach(([T, r]) => {
        if (T.startsWith("date-picker-")) {
          const c = T.replace("date-picker-", "");
          h[c] = r;
        }
        if (T.startsWith("onDatePicker")) {
          const c = T.replace("DatePicker", "");
          h[c] = r;
        }
      }), h;
    }), Q = _(() => {
      const h = {};
      return Object.entries(e).forEach(([T, r]) => {
        if (T.startsWith("popup-")) {
          const c = T.replace("popup-", "");
          h[c] = r;
        }
        if (T.startsWith("onPopup")) {
          const c = T.replace("Popup", "");
          h[c] = r;
        }
      }), h;
    }), pe = _(() => {
      const h = {};
      return Object.entries(e).forEach(([T, r]) => {
        !T.startsWith("date-picker-") && !T.startsWith("onDatePicker") && !T.startsWith("popup-") && !T.startsWith("onPopup") && !T.startsWith("time-picker-") && !T.startsWith("onTimePicker") && !T.startsWith("picker-group-") && !T.startsWith("onPickerGroup") && (K.value ? h[T] = r : T !== "class" && (T === "field-class" ? h.class = r : h[T] = r));
      }), h;
    }), Te = k(null), je = () => Te.value, Fe = k(null), Me = () => Fe.value, We = k(null), it = () => We.value, Ie = k(null), ut = () => Ie.value, Ue = k(null);
    return n({ getVanFieldRef: je, getVanPopupRef: Me, getVanDatePickerRef: it, getVanTimePickerRef: ut, getVanPickerGroupRef: () => Ue.value }), (h, T) => (fe(), we("div", hn, [
      Ve(p(Xe), G({
        ref_key: "VanFieldRef",
        ref: Te
      }, pe.value, {
        readonly: "",
        "is-link": he.value && p(Z),
        modelValue: d.value,
        "onUpdate:modelValue": T[0] || (T[0] = (r) => d.value = r),
        onClick: Se
      }), be({ _: 2 }, [
        ve(h.$slots, (r, c, v) => ({
          name: c,
          fn: H((o) => [
            !c.startsWith("popup-") && !c.startsWith("picker-group-") && !c.startsWith("date-picker-") && !c.startsWith("time-picker-") ? ge(h.$slots, c, G({ key: v }, o), void 0, !0) : ke("", !0)
          ])
        })),
        he.value ? {
          name: "right-icon",
          fn: H(() => [
            l.value && p(L) ? (fe(), Ce(p(Je), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: Ke(Ye, ["stop"])
            })) : tt((fe(), Ce(p(Je), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: Ee.value,
              name: Ee.value
            }, null, 8, ["name"])), [
              [at, !p(Z)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["is-link", "modelValue"]),
      Ve(p(mt), G({
        ref_key: "VanPopupRef",
        ref: Fe,
        show: f.value,
        "onUpdate:show": T[5] || (T[5] = (r) => f.value = r)
      }, Q.value, {
        round: p(I),
        position: p(q)
      }), be({
        default: H(() => [
          Ve(p(Xt), G({
            "active-tab": y.value,
            "onUpdate:activeTab": T[4] || (T[4] = (r) => y.value = r),
            ref_key: "VanPickerGroupRef",
            ref: Ue,
            tabs: t.pickerGroupTabs,
            title: p(ee) || h.$attrs.title
          }, S.value, {
            cancelButtonText: p(ne) || h.$attrs.cancelButtonText || h.$attrs["cancel-button-text"] || "取消",
            onCancel: Oe,
            onConfirm: De
          }), be({
            confirm: H(() => [
              p(se) ? (fe(), we("div", {
                key: 0,
                class: "forever-select",
                onClick: Ke(Le, ["stop"])
              }, [
                Ge("span", null, xe(p(P)), 1)
              ])) : ke("", !0),
              y.value === 0 ? (fe(), we("div", {
                key: 1,
                class: "confirm-text",
                onClick: T[1] || (T[1] = Ke((r) => y.value = 1, ["stop"]))
              }, [
                Ge("span", null, xe(p(x) || h.$attrs.nextStepText || h.$attrs["next-step-text"] || "下一步"), 1)
              ])) : ke("", !0),
              y.value !== 0 ? (fe(), we("div", bn, [
                Ge("span", null, xe(p(U) || h.$attrs.confirmButtonText || h.$attrs["confirm-button-text"] || "确定"), 1)
              ])) : ke("", !0)
            ]),
            default: H(() => [
              Ve(p(zt), G({
                ref_key: "VanDatePickerRef",
                ref: We
              }, w.value, {
                modelValue: u.value,
                "onUpdate:modelValue": T[2] || (T[2] = (r) => u.value = r),
                columnsType: p(N)
              }), be({ _: 2 }, [
                ve(qe.value, (r, c, v) => ({
                  name: c,
                  fn: H((o) => [
                    ge(h.$slots, r.originalName, G({ key: v }, o), void 0, !0)
                  ])
                }))
              ]), 1040, ["modelValue", "columnsType"]),
              Ve(p(qt), G({
                ref_key: "VanTimePickerRef",
                ref: Ie
              }, Y.value, {
                modelValue: D.value,
                "onUpdate:modelValue": T[3] || (T[3] = (r) => D.value = r),
                columnsType: p(ue)
              }), be({ _: 2 }, [
                ve(ze.value, (r, c, v) => ({
                  name: c,
                  fn: H((o) => [
                    ge(h.$slots, r.originalName, G({ key: v }, o), void 0, !0)
                  ])
                }))
              ]), 1040, ["modelValue", "columnsType"])
            ]),
            _: 2
          }, [
            ve(Re.value, (r, c, v) => ({
              name: c,
              fn: H((o) => [
                ge(h.$slots, r.originalName, G({ key: v }, o), void 0, !0)
              ])
            }))
          ]), 1040, ["active-tab", "tabs", "title", "cancelButtonText"])
        ]),
        _: 2
      }, [
        ve(O.value, (r, c, v) => ({
          name: c,
          fn: H((o) => [
            ge(h.$slots, r.originalName, G({ key: v }, o), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ]));
  }
}), St = /* @__PURE__ */ pt(yn, [["__scopeId", "data-v-c158c233"]]), Dn = { class: "van-date-range-picker-dict van-cell-dict van-cell vue3-vant4-dict-pd-0" }, Sn = {
  key: 2,
  class: "confirm-text"
}, Tn = /* @__PURE__ */ Object.assign({
  name: "DictDateRange"
}, {
  __name: "index",
  props: {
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
      validator(t) {
        return ["top", "bottom", "left", "right", "center"].includes(t);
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
      validate(t) {
        let n = ["year", "month", "day"];
        return t.some((i) => !n.includes(i));
      }
    },
    endDatePickerColumnsType: {
      type: Array,
      default: ["year", "month", "day"],
      validate(t) {
        let n = ["year", "month", "day"];
        return t.some((i) => !n.includes(i));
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
      type: String,
      default: ""
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "forever", "picker-group-cancel", "dictChange", "picker-group-confirm"],
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = et(), a = i, d = k(""), f = k(!1), l = k(""), u = k([]), D = k([]), y = k(0), j = t, { inheritClass: K, sameInput: $, valueFormat: A, dateSpacer: U, pickerGroupConfirmButtonText: ne, pickerGroupCancelButtonText: x, pickerGroupNextStepText: ee, pickerGroupTitle: le, startDateSpacer: oe, endDateSpacer: I, popupRound: q, popupPosition: Z, showArrow: L, clearable: ue, endDatePickerColumnsType: N, startDatePickerColumnsType: P, foreverLabel: R, foreverValue: se, showForever: te, startDateFormat: re, endDateFormat: M, formatSpacer: F, format: E, defaultVal: b, modelValue: z } = Be(j), { parent: ie } = nt(rt), B = (r) => {
      if (Pe(e[r]))
        return e[r];
      if (ie && Pe(ie.props[r]))
        return ie.props[r];
    }, V = async (r) => {
      if (!r || r.length < 2)
        return D.value = [], b.value;
      const c = r[1];
      if (c === se.value)
        return D.value = [], R.value;
      const { dateFormatVal: v } = await he(), o = $.value ? c : await ye(c, v, b.value), g = [];
      N.value.forEach((X, de) => {
        if (X === "year") {
          const me = v.indexOf("yyyy");
          g.push(o.substr(me, 4));
        }
        if (X === "month") {
          const me = v.indexOf("MM");
          g.push(o.substr(me, 2));
        }
        if (X === "day") {
          const me = v.indexOf("dd");
          g.push(o.substr(me, 2));
        }
      }), D.value = g;
      let C = o;
      if ($.value) {
        const { dateFormatVal: X, resultDate: de } = await he(g);
        C = await ye(de, X, b.value);
      }
      return C;
    }, J = async (r) => {
      if (!r || r.length < 2)
        return u.value = [], b.value;
      const c = r[0];
      if (c === se.value)
        return u.value = [], se.value;
      const { dateFormatVal: v } = await ae(), o = $.value ? c : await ye(c, v, b.value), g = [];
      P.value.forEach((X, de) => {
        if (X === "year") {
          const me = v.indexOf("yyyy");
          g.push(o.substr(me, 4));
        }
        if (X === "month") {
          const me = v.indexOf("MM");
          g.push(o.substr(me, 2));
        }
        if (X === "day") {
          const me = v.indexOf("dd");
          g.push(o.substr(me, 2));
        }
      }), u.value = g;
      let C = o;
      if ($.value) {
        const { dateFormatVal: X, resultDate: de } = await ae(g);
        C = await ye(de, X, b.value);
      }
      return C;
    }, ae = (r) => {
      const c = (/* @__PURE__ */ new Date()).getFullYear().toString(), v = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), o = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), g = {
        year: c,
        month: v,
        day: o
      };
      let C = [];
      const X = {
        year: "yyyy",
        month: "MM",
        day: "dd"
      };
      P.value.forEach((_e, dt) => {
        g[_e] = r && r[dt] || g[_e], C.push(X[_e]);
      });
      let de = "";
      E.value ? de = (Array.isArray(E.value) ? E.value : E.value.split(F.value))[0] : de = re.value || C.join(oe.value);
      const me = `${g.year}/${g.month}/${g.day}`;
      return { dateFormatVal: de, resultDate: me };
    }, he = (r) => {
      const c = (/* @__PURE__ */ new Date()).getFullYear().toString(), v = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), o = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), g = {
        year: c,
        month: v,
        day: o
      };
      let C = [];
      const X = {
        year: "yyyy",
        month: "MM",
        day: "dd"
      };
      N.value.forEach((_e, dt) => {
        g[_e] = r && r[dt] || g[_e], C.push(X[_e]);
      });
      let de = "";
      E.value ? de = (Array.isArray(E.value) ? E.value : E.value.split(F.value))[1] : de = M.value || C.join(I.value);
      const me = `${g.year}/${g.month}/${g.day}`;
      return { dateFormatVal: de, resultDate: me };
    }, Se = _(() => {
      const r = !!B("disabled"), c = !!B("readonly");
      return !(r || c);
    });
    ce(() => z, async (r) => {
      l.value = r.value;
      const c = await J(r.value), v = await V(r.value);
      c === b.value || v === b.value || c === R.value || v === R.value ? d.value = c : d.value = c + U.value + v;
    }, {
      immediate: !0,
      deep: !0
    }), ce(l, (r, c) => {
      r !== c && a("update:modelValue", r);
    });
    const De = k(/* @__PURE__ */ new Date());
    ce(u, async (r, c) => {
      if (r.length === 0)
        return;
      const { resultDate: v } = await ae(r);
      De.value = new Date(v);
    }), ce(f, async (r) => {
      await Ae(), r || (y.value = 0, Ie.value && Ie.value.confirm(), Ue.value && Ue.value.confirm());
      const c = await J(l.value), v = await V(l.value);
      c === b.value || v === b.value ? d.value = c : d.value = c + U.value + v;
    }), ce(y, (r, c) => {
      c === 0 && Ie.value.confirm(), c === 1 && Ue.value.confirm();
    });
    const Oe = () => {
      Se.value && (f.value = !0);
    }, Le = async (r) => {
      const { dateFormatVal: c, resultDate: v } = await ae(r[0].selectedValues), { dateFormatVal: o, resultDate: g } = await he(r[1].selectedValues), C = await ye(v, c, b.value), X = await ye(g, o, b.value);
      if ($.value)
        l.value = [C, X];
      else if (!A.value)
        l.value = [new Date(v), new Date(g)];
      else {
        const de = await ye(v, A.value, b.value), me = await ye(g, A.value, b.value);
        l.value = [de, me];
      }
      f.value = !1, setTimeout(() => {
        a("dictChange", l.value), a("picker-group-confirm", r);
      }, 0);
    }, Ye = () => {
      f.value = !1, a("picker-group-cancel");
    }, Ee = async () => {
      const { resultDate: r, dateFormatVal: c } = await ae(u.value);
      if ($.value) {
        const v = await ye(r, c, b.value);
        l.value = [v, se.value];
      } else if (!A.value)
        l.value = [new Date(r), se.value];
      else {
        const v = await ye(r, A.value, b.value);
        l.value = [v, se.value];
      }
      D.value = u.value, f.value = !1, await Ae(), setTimeout(() => {
        a("dictChange", l.value), a("forever", l.value);
      }, 0);
    }, ze = async () => {
      l.value = "", await Ae(), a("dictChange", "");
    }, Re = _(() => {
      const r = e.arrowDirection || e["arrow-direction"];
      return r ? `arrow-${r}` : "arrow";
    }), qe = _(() => {
      const r = {};
      return Object.entries(s).forEach(([c, v]) => {
        if (c.startsWith("end-date-picker-")) {
          const o = c.replace("end-date-picker-", "");
          r[o] = {
            originalName: c,
            slotContent: v
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), r;
    }), O = _(() => {
      const r = {};
      return Object.entries(s).forEach(([c, v]) => {
        if (c.startsWith("picker-group-")) {
          const o = c.replace("picker-group-", "");
          r[o] = {
            originalName: c,
            slotContent: v
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), r;
    }), Y = _(() => {
      const r = {};
      return Object.entries(s).forEach(([c, v]) => {
        if (c.startsWith("start-date-picker-")) {
          const o = c.replace("start-date-picker-", "");
          r[o] = {
            originalName: c,
            slotContent: v
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), r;
    }), S = _(() => {
      const r = {};
      return Object.entries(s).forEach(([c, v]) => {
        if (c.startsWith("popup-")) {
          const o = c.replace("popup-", "");
          r[o] = {
            originalName: c,
            slotContent: v
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), r;
    }), w = _(() => {
      const r = {};
      return Object.entries(e).forEach(([c, v]) => {
        if (c.startsWith("end-date-picker-")) {
          const o = c.replace("end-date-picker-", "");
          r[o] = v;
        }
        if (c.startsWith("onEndDatePicker")) {
          const o = c.replace("EndDatePicker", "");
          r[o] = v;
        }
      }), r;
    }), Q = _(() => {
      const r = {};
      return Object.entries(e).forEach(([c, v]) => {
        if (c.startsWith("picker-group-")) {
          const o = c.replace("picker-group-", "");
          r[o] = v;
        }
        if (c.startsWith("onPickerGroup")) {
          const o = c.replace("PickerGroup", "");
          r[o] = v;
        }
      }), r;
    }), pe = _(() => {
      const r = {};
      return Object.entries(e).forEach(([c, v]) => {
        if (c.startsWith("start-date-picker-")) {
          const o = c.replace("start-date-picker-", "");
          r[o] = v;
        }
        if (c.startsWith("onStartDatePicker")) {
          const o = c.replace("StartDatePicker", "");
          r[o] = v;
        }
      }), r;
    }), Te = _(() => {
      const r = {};
      return Object.entries(e).forEach(([c, v]) => {
        if (c.startsWith("popup-")) {
          const o = c.replace("popup-", "");
          r[o] = v;
        }
        if (c.startsWith("onPopup")) {
          const o = c.replace("Popup", "");
          r[o] = v;
        }
      }), r;
    }), je = _(() => {
      const r = {};
      return Object.entries(e).forEach(([c, v]) => {
        !c.startsWith("start-date-picker-") && !c.startsWith("onStartDatePicker") && !c.startsWith("popup-") && !c.startsWith("onPopup") && !c.startsWith("end-date-picker-") && !c.startsWith("onEndDatePicker") && !c.startsWith("picker-group-") && !c.startsWith("onPickerGroup") && (K.value ? r[c] = v : c !== "class" && (c === "field-class" ? r.class = v : r[c] = v));
      }), r;
    }), Fe = k(null), Me = () => Fe.value, We = k(null), it = () => We.value, Ie = k(null), ut = () => Ie.value, Ue = k(null), W = () => Ue.value, h = k(null);
    return n({ getVanFieldRef: Me, getVanPopupRef: it, getVanStartDatePickerRef: ut, getVanEndDatePickerRef: W, getVanPickerGroupRef: () => h.value }), (r, c) => (fe(), we("div", Dn, [
      Ve(p(Xe), G({
        ref_key: "VanFieldRef",
        ref: Fe
      }, je.value, {
        readonly: "",
        "is-link": Se.value && p(L),
        modelValue: d.value,
        "onUpdate:modelValue": c[0] || (c[0] = (v) => d.value = v),
        onClick: Oe
      }), be({ _: 2 }, [
        ve(r.$slots, (v, o, g) => ({
          name: o,
          fn: H((C) => [
            !o.startsWith("popup-") && !o.startsWith("picker-group-") && !o.includes("date-picker-") && !o.includes("time-picker-") ? ge(r.$slots, o, G({ key: g }, C), void 0, !0) : ke("", !0)
          ])
        })),
        Se.value ? {
          name: "right-icon",
          fn: H(() => [
            l.value && l.value.length !== 0 && p(ue) ? (fe(), Ce(p(Je), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: Ke(ze, ["stop"])
            })) : tt((fe(), Ce(p(Je), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: Re.value,
              name: Re.value
            }, null, 8, ["name"])), [
              [at, !p(L)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["is-link", "modelValue"]),
      Ve(p(mt), G({
        ref_key: "VanPopupRef",
        ref: We,
        show: f.value,
        "onUpdate:show": c[5] || (c[5] = (v) => f.value = v)
      }, Te.value, {
        round: p(q),
        position: p(Z)
      }), be({
        default: H(() => [
          Ve(p(Xt), G({
            "active-tab": y.value,
            "onUpdate:activeTab": c[4] || (c[4] = (v) => y.value = v),
            ref_key: "VanPickerGroupRef",
            ref: h,
            tabs: t.pickerGroupTabs,
            title: p(le) || r.$attrs.title
          }, Q.value, {
            cancelButtonText: p(x) || r.$attrs.cancelButtonText || r.$attrs["cancel-button-text"] || "取消",
            onCancel: Ye,
            onConfirm: Le
          }), be({
            confirm: H(() => [
              p(te) && y.value === 1 ? (fe(), we("div", {
                key: 0,
                class: "forever-select",
                onClick: Ke(Ee, ["stop"])
              }, [
                Ge("span", null, xe(p(R)), 1)
              ])) : ke("", !0),
              y.value === 0 ? (fe(), we("div", {
                key: 1,
                class: "confirm-text",
                onClick: c[1] || (c[1] = Ke((v) => y.value = 1, ["stop"]))
              }, [
                Ge("span", null, xe(p(ee) || r.$attrs.nextStepText || r.$attrs["next-step-text"] || "下一步"), 1)
              ])) : ke("", !0),
              y.value !== 0 ? (fe(), we("div", Sn, [
                Ge("span", null, xe(p(ne) || r.$attrs.confirmButtonText || r.$attrs["confirm-button-text"] || "确定"), 1)
              ])) : ke("", !0)
            ]),
            default: H(() => [
              Ve(p(zt), G({
                ref_key: "VanStartDatePickerRef",
                ref: Ie
              }, pe.value, {
                modelValue: u.value,
                "onUpdate:modelValue": c[2] || (c[2] = (v) => u.value = v),
                columnsType: p(P)
              }), be({ _: 2 }, [
                ve(Y.value, (v, o, g) => ({
                  name: o,
                  fn: H((C) => [
                    ge(r.$slots, v.originalName, G({ key: g }, C), void 0, !0)
                  ])
                }))
              ]), 1040, ["modelValue", "columnsType"]),
              Ve(p(zt), G({
                ref_key: "VanEndDatePickerRef",
                ref: Ue,
                "min-date": De.value
              }, w.value, {
                modelValue: D.value,
                "onUpdate:modelValue": c[3] || (c[3] = (v) => D.value = v),
                columnsType: p(N)
              }), be({ _: 2 }, [
                ve(qe.value, (v, o, g) => ({
                  name: o,
                  fn: H((C) => [
                    ge(r.$slots, v.originalName, G({ key: g }, C), void 0, !0)
                  ])
                }))
              ]), 1040, ["min-date", "modelValue", "columnsType"])
            ]),
            _: 2
          }, [
            ve(O.value, (v, o, g) => ({
              name: o,
              fn: H((C) => [
                ge(r.$slots, v.originalName, G({ key: g }, C), void 0, !0)
              ])
            }))
          ]), 1040, ["active-tab", "tabs", "title", "cancelButtonText"])
        ]),
        _: 2
      }, [
        ve(S.value, (v, o, g) => ({
          name: o,
          fn: H((C) => [
            ge(r.$slots, v.originalName, G({ key: g }, C), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ]));
  }
}), Tt = /* @__PURE__ */ pt(Tn, [["__scopeId", "data-v-a17e3917"]]), Vn = { class: "van-time-range-picker-dict van-cell-dict van-cell vue3-vant4-dict-pd-0" }, Cn = {
  key: 2,
  class: "confirm-text"
}, _n = /* @__PURE__ */ Object.assign({
  name: "DictTimeRange"
}, {
  __name: "index",
  props: {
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
      validator(t) {
        return ["top", "bottom", "left", "right", "center"].includes(t);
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
      validate(t) {
        let n = ["hour", "minute", "second"];
        return t.some((i) => !n.includes(i));
      }
    },
    endTimePickerColumnsType: {
      type: Array,
      default: ["hour", "minute"],
      validate(t) {
        let n = ["hour", "minute", "second"];
        return t.some((i) => !n.includes(i));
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
      type: String,
      default: ""
    },
    modelValue: {}
    //接受外部v-model传入的值
  },
  emits: ["dictChange", "update:modelValue", "forever", "picker-group-cancel", "dictChange", "picker-group-confirm"],
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = et(), a = i, d = k(""), f = k(!1), l = k(""), u = k([]), D = k([]), y = k(0), j = t, { inheritClass: K, sameInput: $, valueFormat: A, timeSpacer: U, pickerGroupConfirmButtonText: ne, pickerGroupCancelButtonText: x, pickerGroupNextStepText: ee, pickerGroupTitle: le, startTimeSpacer: oe, endTimeSpacer: I, popupRound: q, popupPosition: Z, showArrow: L, clearable: ue, endTimePickerColumnsType: N, startTimePickerColumnsType: P, foreverLabel: R, foreverValue: se, showForever: te, startTimeFormat: re, endTimeFormat: M, formatSpacer: F, format: E, defaultVal: b, modelValue: z } = Be(j), { parent: ie } = nt(rt), B = (r) => {
      if (Pe(e[r]))
        return e[r];
      if (ie && Pe(ie.props[r]))
        return ie.props[r];
    }, V = async (r) => {
      if (!r || r.length < 2)
        return D.value = [], b.value;
      const c = r[1];
      if (c === se.value)
        return D.value = [], R.value;
      const { dateFormatVal: v } = await he(), o = $.value ? c : await ye(c, v, b.value), g = [];
      N.value.forEach((X, de) => {
        if (X === "hour") {
          const me = v.indexOf("hh");
          g.push(o.substr(me, 2));
        }
        if (X === "minute") {
          const me = v.indexOf("mm");
          g.push(o.substr(me, 2));
        }
        if (X === "second") {
          const me = v.indexOf("ss");
          g.push(o.substr(me, 2));
        }
      }), D.value = g;
      let C = o;
      if ($.value) {
        const { dateFormatVal: X, resultDate: de } = await he(g);
        C = await ye(de, X, b.value);
      }
      return C;
    }, J = async (r) => {
      if (!r || r.length < 2)
        return u.value = [], b.value;
      const c = r[0];
      if (c === se.value)
        return u.value = [], se.value;
      const { dateFormatVal: v } = await ae(), o = $.value ? c : await ye(c, v, b.value), g = [];
      P.value.forEach((X, de) => {
        if (X === "hour") {
          const me = v.indexOf("hh");
          g.push(o.substr(me, 2));
        }
        if (X === "minute") {
          const me = v.indexOf("mm");
          g.push(o.substr(me, 2));
        }
        if (X === "second") {
          const me = v.indexOf("ss");
          g.push(o.substr(me, 2));
        }
      }), u.value = g;
      let C = o;
      if ($.value) {
        const { dateFormatVal: X, resultDate: de } = await ae(g);
        C = await ye(de, X, b.value);
      }
      return C;
    }, ae = (r) => {
      const c = (/* @__PURE__ */ new Date()).getFullYear().toString(), v = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), o = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), g = {
        year: c,
        month: v,
        day: o,
        hour: "00",
        minute: "00",
        second: "00"
      };
      let C = [];
      const X = {
        hour: "hh",
        minute: "mm",
        second: "ss"
      };
      P.value.forEach((_e, dt) => {
        g[_e] = r && r[dt] || g[_e], C.push(X[_e]);
      });
      let de = "";
      E.value ? de = (Array.isArray(E.value) ? E.value : E.value.split(F.value))[1] : de = re.value || C.join(oe.value);
      const me = `${g.year}/${g.month}/${g.day} ${g.hour}:${g.minute}:${g.second}`;
      return { dateFormatVal: de, resultDate: me };
    }, he = (r) => {
      const c = (/* @__PURE__ */ new Date()).getFullYear().toString(), v = String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0"), o = String((/* @__PURE__ */ new Date()).getDate()).padStart(2, "0"), g = {
        year: c,
        month: v,
        day: o,
        hour: "00",
        minute: "00",
        second: "00"
      };
      let C = [];
      const X = {
        hour: "hh",
        minute: "mm",
        second: "ss"
      };
      N.value.forEach((_e, dt) => {
        g[_e] = r && r[dt] || g[_e], C.push(X[_e]);
      });
      let de = "";
      E.value ? de = (Array.isArray(E.value) ? E.value : E.value.split(F.value))[1] : de = M.value || C.join(I.value);
      const me = `${g.year}/${g.month}/${g.day} ${g.hour}:${g.minute}:${g.second}`;
      return { dateFormatVal: de, resultDate: me };
    }, Se = _(() => {
      const r = !!B("disabled"), c = !!B("readonly");
      return !(r || c);
    });
    ce(() => z, async (r) => {
      l.value = r.value;
      const c = await J(r.value), v = await V(r.value);
      c === b.value || v === b.value || c === R.value || v === R.value ? d.value = c : d.value = c + U.value + v;
    }, {
      immediate: !0,
      deep: !0
    }), ce(l, (r, c) => {
      r !== c && a("update:modelValue", r);
    });
    const De = k("00:00:00");
    ce(u, async (r, c) => {
      if (r.length === 0)
        return;
      const { resultDate: v } = await ae(r), o = ye(v, "hh:mm:ss", "00:00:00");
      De.value = o;
    }), ce(f, async (r) => {
      await Ae(), r || (y.value = 0, Ie.value && Ie.value.confirm(), Ue.value && Ue.value.confirm());
      const c = await J(l.value), v = await V(l.value);
      c === b.value || v === b.value ? d.value = c : d.value = c + U.value + v;
    }), ce(y, (r, c) => {
      c === 0 && Ie.value.confirm(), c === 1 && Ue.value.confirm();
    });
    const Oe = () => {
      Se.value && (f.value = !0);
    }, Le = async (r) => {
      const { dateFormatVal: c, resultDate: v } = await ae(r[0].selectedValues), { dateFormatVal: o, resultDate: g } = await he(r[1].selectedValues), C = await ye(v, c, b.value), X = await ye(g, o, b.value);
      if ($.value)
        l.value = [C, X];
      else if (!A.value)
        l.value = [new Date(v), new Date(g)];
      else {
        const de = await ye(v, A.value, b.value), me = await ye(g, A.value, b.value);
        l.value = [de, me];
      }
      f.value = !1, setTimeout(() => {
        a("dictChange", l.value), a("picker-group-confirm", r);
      }, 0);
    }, Ye = () => {
      f.value = !1, a("picker-group-cancel");
    }, Ee = async () => {
      const { resultDate: r, dateFormatVal: c } = await ae(u.value);
      if ($.value) {
        const v = await ye(r, c, b.value);
        l.value = [v, se.value];
      } else if (!A.value)
        l.value = [new Date(r), se.value];
      else {
        const v = await ye(r, A.value, b.value);
        l.value = [v, se.value];
      }
      D.value = u.value, f.value = !1, await Ae(), setTimeout(() => {
        a("dictChange", l.value), a("forever", l.value);
      }, 0);
    }, ze = async () => {
      l.value = "", await Ae(), a("dictChange", "");
    }, Re = _(() => {
      const r = e.arrowDirection || e["arrow-direction"];
      return r ? `arrow-${r}` : "arrow";
    }), qe = _(() => {
      const r = {};
      return Object.entries(s).forEach(([c, v]) => {
        if (c.startsWith("end-time-picker-")) {
          const o = c.replace("end-time-picker-", "");
          r[o] = {
            originalName: c,
            slotContent: v
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), r;
    }), O = _(() => {
      const r = {};
      return Object.entries(s).forEach(([c, v]) => {
        if (c.startsWith("picker-group-")) {
          const o = c.replace("picker-group-", "");
          r[o] = {
            originalName: c,
            slotContent: v
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), r;
    }), Y = _(() => {
      const r = {};
      return Object.entries(s).forEach(([c, v]) => {
        if (c.startsWith("start-time-picker-")) {
          const o = c.replace("start-time-picker-", "");
          r[o] = {
            originalName: c,
            slotContent: v
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), r;
    }), S = _(() => {
      const r = {};
      return Object.entries(s).forEach(([c, v]) => {
        if (c.startsWith("popup-")) {
          const o = c.replace("popup-", "");
          r[o] = {
            originalName: c,
            slotContent: v
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), r;
    }), w = _(() => {
      const r = {};
      return Object.entries(e).forEach(([c, v]) => {
        if (c.startsWith("end-time-picker-")) {
          const o = c.replace("end-time-picker-", "");
          r[o] = v;
        }
        if (c.startsWith("onEndTimePicker")) {
          const o = c.replace("EndTimePicker", "");
          r[o] = v;
        }
      }), r;
    }), Q = _(() => {
      const r = {};
      return Object.entries(e).forEach(([c, v]) => {
        if (c.startsWith("picker-group-")) {
          const o = c.replace("picker-group-", "");
          r[o] = v;
        }
        if (c.startsWith("onPickerGroup")) {
          const o = c.replace("PickerGroup", "");
          r[o] = v;
        }
      }), r;
    }), pe = _(() => {
      const r = {};
      return Object.entries(e).forEach(([c, v]) => {
        if (c.startsWith("start-time-picker-")) {
          const o = c.replace("start-time-picker-", "");
          r[o] = v;
        }
        if (c.startsWith("onStartTimePicker")) {
          const o = c.replace("StartTimePicker", "");
          r[o] = v;
        }
      }), r;
    }), Te = _(() => {
      const r = {};
      return Object.entries(e).forEach(([c, v]) => {
        if (c.startsWith("popup-")) {
          const o = c.replace("popup-", "");
          r[o] = v;
        }
        if (c.startsWith("onPopup")) {
          const o = c.replace("Popup", "");
          r[o] = v;
        }
      }), r;
    }), je = _(() => {
      const r = {};
      return Object.entries(e).forEach(([c, v]) => {
        !c.startsWith("start-time-picker-") && !c.startsWith("onStartTimePicker") && !c.startsWith("popup-") && !c.startsWith("onPopup") && !c.startsWith("end-time-picker-") && !c.startsWith("onEndTimePicker") && !c.startsWith("picker-group-") && !c.startsWith("onPickerGroup") && (K.value ? r[c] = v : c !== "class" && (c === "field-class" ? r.class = v : r[c] = v));
      }), r;
    }), Fe = k(null), Me = () => Fe.value, We = k(null), it = () => We.value, Ie = k(null), ut = () => Ie.value, Ue = k(null), W = () => Ue.value, h = k(null);
    return n({ getVanFieldRef: Me, getVanPopupRef: it, getVanStartTimePickerRef: ut, getVanEndTimePickerRef: W, getVanPickerGroupRef: () => h.value }), (r, c) => (fe(), we("div", Vn, [
      Ve(p(Xe), G({
        ref_key: "VanFieldRef",
        ref: Fe
      }, je.value, {
        readonly: "",
        "is-link": Se.value && p(L),
        modelValue: d.value,
        "onUpdate:modelValue": c[0] || (c[0] = (v) => d.value = v),
        onClick: Oe
      }), be({ _: 2 }, [
        ve(r.$slots, (v, o, g) => ({
          name: o,
          fn: H((C) => [
            !o.startsWith("popup-") && !o.startsWith("picker-group-") && !o.includes("date-picker-") && !o.includes("time-picker-") ? ge(r.$slots, o, G({ key: g }, C), void 0, !0) : ke("", !0)
          ])
        })),
        Se.value ? {
          name: "right-icon",
          fn: H(() => [
            l.value && l.value.length !== 0 && p(ue) ? (fe(), Ce(p(Je), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: Ke(ze, ["stop"])
            })) : tt((fe(), Ce(p(Je), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: Re.value,
              name: Re.value
            }, null, 8, ["name"])), [
              [at, !p(L)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["is-link", "modelValue"]),
      Ve(p(mt), G({
        ref_key: "VanPopupRef",
        ref: We,
        show: f.value,
        "onUpdate:show": c[5] || (c[5] = (v) => f.value = v)
      }, Te.value, {
        round: p(q),
        position: p(Z)
      }), be({
        default: H(() => [
          Ve(p(Xt), G({
            "active-tab": y.value,
            "onUpdate:activeTab": c[4] || (c[4] = (v) => y.value = v),
            ref_key: "VanPickerGroupRef",
            ref: h,
            tabs: t.pickerGroupTabs,
            title: p(le) || r.$attrs.title
          }, Q.value, {
            cancelButtonText: p(x) || r.$attrs.cancelButtonText || r.$attrs["cancel-button-text"] || "取消",
            onCancel: Ye,
            onConfirm: Le
          }), be({
            confirm: H(() => [
              p(te) && y.value === 1 ? (fe(), we("div", {
                key: 0,
                class: "forever-select",
                onClick: Ke(Ee, ["stop"])
              }, [
                Ge("span", null, xe(p(R)), 1)
              ])) : ke("", !0),
              y.value === 0 ? (fe(), we("div", {
                key: 1,
                class: "confirm-text",
                onClick: c[1] || (c[1] = Ke((v) => y.value = 1, ["stop"]))
              }, [
                Ge("span", null, xe(p(ee) || r.$attrs.nextStepText || r.$attrs["next-step-text"] || "下一步"), 1)
              ])) : ke("", !0),
              y.value !== 0 ? (fe(), we("div", Cn, [
                Ge("span", null, xe(p(ne) || r.$attrs.confirmButtonText || r.$attrs["confirm-button-text"] || "确定"), 1)
              ])) : ke("", !0)
            ]),
            default: H(() => [
              Ve(p(qt), G({
                ref_key: "VanStartTimePickerRef",
                ref: Ie
              }, pe.value, {
                modelValue: u.value,
                "onUpdate:modelValue": c[2] || (c[2] = (v) => u.value = v),
                columnsType: p(P)
              }), be({ _: 2 }, [
                ve(Y.value, (v, o, g) => ({
                  name: o,
                  fn: H((C) => [
                    ge(r.$slots, v.originalName, G({ key: g }, C), void 0, !0)
                  ])
                }))
              ]), 1040, ["modelValue", "columnsType"]),
              Ve(p(qt), G({
                ref_key: "VanEndTimePickerRef",
                ref: Ue,
                "min-time": De.value
              }, w.value, {
                modelValue: D.value,
                "onUpdate:modelValue": c[3] || (c[3] = (v) => D.value = v),
                columnsType: p(N)
              }), be({ _: 2 }, [
                ve(qe.value, (v, o, g) => ({
                  name: o,
                  fn: H((C) => [
                    ge(r.$slots, v.originalName, G({ key: g }, C), void 0, !0)
                  ])
                }))
              ]), 1040, ["min-time", "modelValue", "columnsType"])
            ]),
            _: 2
          }, [
            ve(O.value, (v, o, g) => ({
              name: o,
              fn: H((C) => [
                ge(r.$slots, v.originalName, G({ key: g }, C), void 0, !0)
              ])
            }))
          ]), 1040, ["active-tab", "tabs", "title", "cancelButtonText"])
        ]),
        _: 2
      }, [
        ve(S.value, (v, o, g) => ({
          name: o,
          fn: H((C) => [
            ge(r.$slots, v.originalName, G({ key: g }, C), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ]));
  }
}), Vt = /* @__PURE__ */ pt(_n, [["__scopeId", "data-v-fe569043"]]), It = /* @__PURE__ */ Object.assign({
  name: "DictDatePicker"
}, {
  __name: "index",
  props: {
    type: {
      type: String,
      default: "date",
      validator(t) {
        return ["date", "datetime", "time", "dateRange", "timeRange"].includes(t);
      }
    }
  },
  setup(t) {
    const n = t, { type: i } = Be(n);
    return (e, s) => p(i) === "date" ? (fe(), Ce(yt, He(G({ key: 0 }, e.$attrs)), null, 16)) : p(i) === "time" ? (fe(), Ce(Dt, He(G({ key: 1 }, e.$attrs)), null, 16)) : p(i) === "datetime" ? (fe(), Ce(St, He(G({ key: 2 }, e.$attrs)), null, 16)) : p(i) === "dateRange" ? (fe(), Ce(Tt, He(G({ key: 3 }, e.$attrs)), null, 16)) : p(i) === "timeRange" ? (fe(), Ce(Vt, He(G({ key: 4 }, e.$attrs)), null, 16)) : ke("", !0);
  }
});
It.install = function(t, n = "Dict") {
  const i = It.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, It);
};
const On = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: It
}, Symbol.toStringTag, { value: "Module" }));
Tt.install = function(t, n = "Dict") {
  const i = Tt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Tt);
};
const Fn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tt
}, Symbol.toStringTag, { value: "Module" }));
St.install = function(t, n = "Dict") {
  const i = St.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, St);
};
const kn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: St
}, Symbol.toStringTag, { value: "Module" })), Gt = /* @__PURE__ */ Object.assign({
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
  setup(t, { expose: n, emit: i }) {
    const e = i, s = t, { data: a, format: d, keyValue: f, dictType: l, disabledObj: u, filterDataFun: D, disabledDataFun: y } = Be(s);
    let j = k("");
    const K = st({ list: [] }), $ = lt(m.state.dictConfig), A = _(() => m.state.isGettingAllDictTypes), U = _(() => m.state.isGettingDictTypes), ne = _(() => {
      if (!(a != null && a.value))
        return K.list.map((Z) => ({
          text: Z[$.format.label],
          value: Z[$.format.value],
          disabled: Z[$.format.disabled],
          icon: Z[$.format.icon] || ""
        }));
      const I = JSON.parse(JSON.stringify($.format)), q = Object.assign(I, d.value);
      return a.value.map((Z) => ({
        text: Z[q.label],
        value: Z[q.value],
        disabled: Z[q.disabled],
        icon: Z[q.icon]
      }));
    });
    ce(U, (I) => {
      !I.includes(l.value) && !(a != null && a.value) && x();
    }), ce(A, (I) => {
      !I && !(a != null && a.value) && x();
    }), ce(a, (I) => {
      K.list = JSON.parse(JSON.stringify(I));
      const q = Object.assign($.format, d.value);
      K.list.length > 0 && K.list[0][q.value] ? K.list = K.list.map((Z) => ({
        [$.format.value]: Z[q.value],
        [$.format.label]: Z[q.label],
        [$.format.icon]: Z[q.icon] || ""
      })) : K.list = K.list.map((Z) => ({
        [$.format.value]: Z,
        [$.format.label]: Z
      }));
    }, {
      immediate: !1
      // 首次执行
    });
    const x = async () => {
      if (!l.value || a.value && a.value.length >= 0)
        return;
      let I = [];
      if (typeof l.value == "object") {
        j.value = l.value.type;
        const q = await m.actions.getDictDataObj(j.value);
        I = [].concat(q[j.value]);
        const {
          filters: Z,
          filterType: L = $.format.value,
          reverse: ue = !1
        } = l.value, N = typeof Z == "string" ? Z.split(",") : Z;
        ue ? I = I.filter((P) => !N.includes(P[L])) : I = I.filter((P) => N.includes(P[L]));
      } else {
        j.value = l.value;
        const q = await m.actions.getDictDataObj(j.value);
        I = [].concat(q[j.value]);
      }
      if (D.value && (I = D.value(I)), y.value)
        I = I.map((q) => ({
          ...q,
          [$.format.disabled]: y.value(q)
        }));
      else if (u.value) {
        const {
          disabledValues: q,
          disabledType: Z = $.format.value,
          reverse: L = !1
        } = u.value, ue = typeof q == "string" ? q.split(",") : q;
        L ? I = I.map((N) => {
          const P = JSON.parse(JSON.stringify(N));
          return P[$.format.disabled] = !ue.includes(P[Z]) || P[$.format.disabled], P;
        }) : I = I.map((N) => {
          const P = JSON.parse(JSON.stringify(N));
          return P[$.format.disabled] = ue.includes(P[Z]) || P[$.format.disabled], P;
        });
      }
      K.list = I;
    }, ee = (I) => {
      if (!f.value)
        e("dictChange", I);
      else {
        const Z = (a != null && a.value ? a.value : K.list).find((L) => L[$.format.value] === I);
        e("dictChange", Z);
      }
      e("change", I);
    };
    ot(() => {
      a != null && a.value || x();
    });
    const le = k(null);
    return n({ getVanDropdownItemRef: () => le.value }), (I, q) => (fe(), Ce(p(ka), G({
      ref_key: "VanDropdownItemRef",
      ref: le
    }, I.$attrs, {
      onChange: ee,
      options: ne.value
    }), be({ _: 2 }, [
      ve(I.$slots, (Z, L, ue) => ({
        name: L,
        fn: H((N) => [
          ge(I.$slots, L, He(Ta(N)))
        ])
      }))
    ]), 1040, ["options"]));
  }
});
Gt.install = function(t, n = "Dict") {
  const i = Gt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Gt);
};
const wn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gt
}, Symbol.toStringTag, { value: "Module" })), jn = { class: "van-field-dict van-cell-dict van-cell vue3-vant4-dict-pd-0" }, An = /* @__PURE__ */ Object.assign({
  name: "DictField"
}, {
  __name: "index",
  props: {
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
      type: String,
      //缺省时展示
      default: ""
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
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = i, { parent: a } = nt(rt), d = k(""), f = k(""), l = k(!1), u = k(!1), D = t, { inheritClass: y, isMask: j, defaultVal: K, maskType: $, maskStart: A, maskEnd: U, maskMiddle: ne, maskSymbol: x, modelValue: ee } = Be(D), le = (F) => {
      if (Pe(e[F]))
        return e[F];
      if (a && Pe(a.props[F]))
        return a.props[F];
    }, oe = k(!1), I = k(""), q = _(() => {
      const F = !!le("disabled"), E = !!le("readonly");
      return !!(F || E);
    }), Z = _(() => {
      if ($.value) {
        if (Array.isArray($.value))
          return {
            start: A.value || $.value[0] || 0,
            middle: ne.value || $.value[1] || 0,
            end: U.value || $.value[2] || 0,
            symbol: x.value || $.value[3] || "*",
            defaultVal: K.value
          };
        if (typeof $.value == "object") {
          const F = {
            start: A.value || 0,
            middle: ne.value || 0,
            end: U.value || 0,
            symbol: x.value || "*",
            defaultVal: K.value
          };
          return Object.assign(F, $.value);
        } else {
          if (!["mobile", "address", "idCard", "name", "email", "none"].includes($.value)) {
            console.error("maskType参数错误");
            return;
          }
          return $.value;
        }
      } else
        return {
          start: A.value || 0,
          middle: ne.value || 0,
          end: U.value || 0,
          symbol: x.value || "*",
          defaultVal: K.value
        };
    }), L = _(() => !!$.value || !!A.value || !!ne.value || !!U.value), ue = () => {
      if (l.value = !1, L.value && j.value) {
        const F = bt(ee.value, Z.value);
        d.value = F, u.value = !0;
      }
    };
    ce(() => ee, (F) => {
      l.value || (ue(), f.value = F.value);
    }, {
      immediate: !0,
      deep: !0
    }), ce(f, (F, E) => {
      F !== E && s("update:modelValue", F);
    }), ce(q, (F) => {
      F ? j.value ? ue() : u.value = !1 : ue();
    }, {
      immediate: !0
    }), ce(j, (F) => {
      F ? ue() : u.value = !1;
    });
    const N = () => {
      if (oe.value) {
        f.value = I.value;
        return;
      }
      f.value = "";
    }, P = _(() => {
      const F = {};
      return Object.entries(e).forEach(([E, b]) => {
        y.value ? F[E] = b : E !== "class" && (E === "field-class" ? F.class = b : F[E] = b);
      }), F;
    }), R = () => {
      (!Pe(e.clearTrigger) || e.clearTrigger === "focus") && (oe.value = !0, I.value = f.value, setTimeout(() => {
        I.value = "", oe.value = !1;
      }, 520)), l.value = !0, !q.value && (u.value = !1);
    }, se = k(null), te = () => se.value, re = k(null);
    return n({ getVanFieldRef: te, getVanFieldRefMask: () => re.value }), (F, E) => (fe(), we("div", jn, [
      Ve(p(Xe), G({
        ref_key: "VanFieldRef",
        ref: se
      }, P.value, {
        modelValue: f.value,
        "onUpdate:modelValue": E[0] || (E[0] = (b) => f.value = b),
        onFocus: R,
        onBlur: ue,
        onClear: N
      }), be({ _: 2 }, [
        ve(F.$slots, (b, z, ie) => ({
          name: z,
          fn: H((B) => [
            ge(F.$slots, z, G({ key: ie }, B), void 0, !0)
          ])
        }))
      ]), 1040, ["modelValue"]),
      L.value ? tt((fe(), Ce(p(Xe), G({
        key: 0,
        ref_key: "VanFieldRefMask",
        ref: re,
        name: F.$attrs.name && F.$attrs.name + "Camouflage"
      }, P.value, {
        class: "camouflage",
        modelValue: d.value,
        "onUpdate:modelValue": E[1] || (E[1] = (b) => d.value = b)
      }), be({ _: 2 }, [
        ve(F.$slots, (b, z, ie) => ({
          name: z,
          fn: H((B) => [
            ge(F.$slots, z, G({ key: ie }, B), void 0, !0)
          ])
        }))
      ]), 1040, ["name", "modelValue"])), [
        [at, u.value]
      ]) : ke("", !0)
    ]));
  }
}), xt = /* @__PURE__ */ pt(An, [["__scopeId", "data-v-6ef826d2"]]);
xt.install = function(t, n = "Dict") {
  const i = xt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, xt);
};
const Pn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xt
}, Symbol.toStringTag, { value: "Module" })), $n = { class: "van-list-dict" }, Rn = /* @__PURE__ */ Object.assign({
  name: "DictList"
}, {
  __name: "index",
  props: {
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
    // 获取数据的Promise函数 (page, pageSize, searchParams) => Promise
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
  setup(t, { expose: n }) {
    const i = Qe(), e = et(), s = t, { inheritClass: a, enablePullRefresh: d, pageSize: f, immediateLoad: l, validateSearchParamsFun: u } = Be(s), D = k(!1), y = k([]), j = k(0), K = k(!1), $ = k(!1), A = k(!1), U = k({}), ne = k(null), x = async () => {
      j.value++, ne.value && (console.log("检测到新请求，取消旧请求"), ne.value.abort("检测到新请求，取消旧请求"));
      const M = new AbortController();
      ne.value = M;
      try {
        const F = await s.fetchData(
          j.value,
          f.value,
          U.value,
          M.signal
          // 新增：传递取消信号
        ).catch(() => {
          ne.value = null;
        });
        if (ne.value !== M) {
          console.log("这是旧请求 ");
          return;
        }
        (A.value || D.value) && (y.value = [], A.value = !1, D.value = !1), y.value = y.value.concat(F.list), K.value = !1, y.value.length >= F.total && ($.value = !0), ne.value = null;
      } catch (F) {
        if (K.value = !1, F.name === "AbortError") {
          console.log("旧请求已被取消");
          return;
        }
      }
    }, ee = () => {
      let M = !0;
      l.value || (M = u.value(U.value)), M && (D.value = !0, $.value = !1, K.value = !0, j.value = 0, x());
    }, le = (M = {}) => {
      U.value = { ...U.value, ...M }, ee();
    }, oe = () => {
      y.value = [], j.value = 0, $.value = !1, K.value = !1, A.value = !1, U.value = {}, ne.value = null;
    };
    ot(() => {
      l.value && le();
    });
    const I = _(() => {
      const M = {};
      return Object.entries(i).forEach(([F, E]) => {
        !F.startsWith("pull-refresh-") && !F.startsWith("onPullRefresh") && !F.startsWith("empty-") && !F.startsWith("onEmpty") && (a.value ? M[F] = E : F !== "class" && (F === "list-class" ? M.class = E : M[F] = E));
      }), M;
    }), q = _(() => {
      const M = {};
      return Object.entries(i).forEach(([F, E]) => {
        if (F.startsWith("pull-refresh-")) {
          const b = F.replace("pull-refresh-", "");
          M[b] = E;
        }
        if (F.startsWith("onPullRefresh")) {
          const b = F.replace("PullRefresh", "");
          M[b] = E;
        }
      }), M;
    }), Z = _(() => {
      const M = {};
      return Object.entries(i).forEach(([F, E]) => {
        if (F.startsWith("empty-")) {
          const b = F.replace("empty-", "");
          M[b] = E;
        }
        if (F.startsWith("onEmpty")) {
          const b = F.replace("Empty", "");
          M[b] = E;
        }
      }), M;
    }), L = _(() => {
      const M = {};
      return Object.entries(e).forEach(([F, E]) => {
        if (F.startsWith("pull-refresh-")) {
          const b = F.replace("pull-refresh-", "");
          M[b] = {
            originalName: F,
            slotContent: E
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), M;
    }), ue = _(() => {
      const M = {};
      return Object.entries(e).forEach(([F, E]) => {
        if (F.startsWith("empty-")) {
          const b = F.replace("empty-", "");
          M[b] = {
            originalName: F,
            slotContent: E
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), M;
    }), N = k(null), P = () => N.value, R = k(null), se = () => R.value, te = k(null);
    return n({ handleSearch: le, reset: oe, getVanListRef: P, getVanPullRefreshRef: se, getVanEmptyRef: () => te.value }), (M, F) => (fe(), we("div", $n, [
      ge(M.$slots, "search", {}, void 0, !0),
      p(d) ? (fe(), Ce(p(wa), G({
        key: 0,
        ref_key: "VanPullRefreshRef",
        ref: R,
        class: ["content-wrap", A.value ? "refreshing" : ""],
        modelValue: A.value,
        "onUpdate:modelValue": F[2] || (F[2] = (E) => A.value = E)
      }, q.value, { onRefresh: ee }), be({
        default: H(() => [
          Ve(p(aa), G({
            ref_key: "VanListRef",
            ref: N
          }, I.value, {
            loading: K.value,
            "onUpdate:loading": F[0] || (F[0] = (E) => K.value = E),
            finished: $.value,
            "onUpdate:finished": F[1] || (F[1] = (E) => $.value = E),
            "immediate-check": !1,
            onLoad: x
          }), be({
            default: H(() => [
              y.value.length > 0 ? (fe(!0), we(Ct, { key: 0 }, ve(y.value, (E, b) => ge(M.$slots, "list-item", {
                key: b,
                item: E,
                index: b
              }, void 0, !0)), 128)) : !K.value && !A.value ? tt((fe(), Ce(p(na), G({
                key: 1,
                ref_key: "VanEmptyRef",
                ref: te
              }, Z.value), be({ _: 2 }, [
                ve(ue.value, (E, b, z) => ({
                  name: b,
                  fn: H((ie) => [
                    ge(M.$slots, E.originalName, G({ key: z }, ie), void 0, !0)
                  ])
                }))
              ]), 1040)), [
                [at, y.value.length === 0 && !A.value && !K.value]
              ]) : ke("", !0)
            ]),
            _: 2
          }, [
            ve(M.$slots, (E, b, z) => ({
              name: b,
              fn: H((ie) => [
                !b.startsWith("pull-refresh-") && !b.startsWith("empty-") ? ge(M.$slots, b, He(G({ key: 0 }, ie)), void 0, !0) : ke("", !0)
              ])
            }))
          ]), 1040, ["loading", "finished"])
        ]),
        _: 2
      }, [
        ve(L.value, (E, b, z) => ({
          name: b,
          fn: H((ie) => [
            ge(M.$slots, E.originalName, G({ key: z }, ie), void 0, !0)
          ])
        }))
      ]), 1040, ["class", "modelValue"])) : (fe(), Ce(p(aa), G({
        key: 1,
        ref_key: "VanListRef",
        ref: N,
        loading: K.value,
        "onUpdate:loading": F[3] || (F[3] = (E) => K.value = E),
        finished: $.value,
        "onUpdate:finished": F[4] || (F[4] = (E) => $.value = E),
        "immediate-check": !1
      }, I.value, { onLoad: x }), be({
        default: H(() => [
          y.value.length > 0 ? (fe(!0), we(Ct, { key: 0 }, ve(y.value, (E, b) => ge(M.$slots, "list-item", {
            key: b,
            item: E,
            index: b
          }, void 0, !0)), 128)) : K.value ? ke("", !0) : tt((fe(), Ce(p(na), G({
            key: 1,
            ref_key: "VanEmptyRef",
            ref: te
          }, Z.value), be({ _: 2 }, [
            ve(ue.value, (E, b, z) => ({
              name: b,
              fn: H((ie) => [
                ge(M.$slots, E.originalName, G({ key: z }, ie), void 0, !0)
              ])
            }))
          ]), 1040)), [
            [at, y.value.length === 0 && !K.value]
          ])
        ]),
        _: 2
      }, [
        ve(M.$slots, (E, b, z) => ({
          name: b,
          fn: H((ie) => [
            !b.startsWith("pull-refresh-") && !b.startsWith("empty-") ? ge(M.$slots, b, He(G({ key: 0 }, ie)), void 0, !0) : ke("", !0)
          ])
        }))
      ]), 1040, ["loading", "finished"]))
    ]));
  }
}), Nt = /* @__PURE__ */ pt(Rn, [["__scopeId", "data-v-0bfcb5c5"]]);
Nt.install = function(t, n = "Dict") {
  const i = Nt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Nt);
};
const En = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Nt
}, Symbol.toStringTag, { value: "Module" })), In = { class: "van-multiple-select-dict van-cell-dict van-cell vue3-vant4-dict-pd-0" }, Gn = { class: "van-picker__toolbar" }, xn = { class: "van-ellipsis van-picker__title" }, Nn = /* @__PURE__ */ Object.assign({
  name: "DictMultipleSelect"
}, {
  __name: "index",
  props: {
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
      validator(t) {
        return ["top", "bottom", "left", "right", "center"].includes(t);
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
    }
  },
  emits: ["dictChange", "update:modelValue", "popup-cancel", "popup-confirm"],
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = et(), a = i, d = t, { inheritClass: f, popupConfirmButtonText: l, popupCancelButtonText: u, popupTitle: D, popupRound: y, popupPosition: j, showArrow: K, clearable: $, spacer: A, height: U, data: ne, format: x, keyValue: ee, dictType: le, modelValue: oe, disabledObj: I, filterDataFun: q, disabledDataFun: Z } = Be(d);
    let L = k(!1), ue = k([]), N = k(""), P = k([]);
    const R = st({ list: [] }), se = lt(m.state.dictConfig), { parent: te } = nt(rt), re = (W) => {
      if (Pe(e[W]))
        return e[W];
      if (te && Pe(te.props[W]))
        return te.props[W];
    }, M = (W) => {
      R.list = JSON.parse(JSON.stringify(W)), R.list.length > 0 && R.list[0][x.value.value] ? R.list = R.list.map((h) => ({
        [se.format.value]: h[x.value.value],
        [se.format.label]: h[x.value.label],
        [se.format.disabled]: h[x.value.disabled],
        ...h
      })) : R.list = R.list.map((h) => ({
        [se.format.value]: h,
        [se.format.label]: h,
        [se.format.disabled]: !1
      }));
    }, F = _(() => m.state.isGettingAllDictTypes), E = _(() => m.state.isGettingDictTypes), b = _(() => R.list.filter((W) => ue.value.includes(W[se.format.value]))), z = _(() => b.value.map((W) => W[se.format.label]).join(A.value)), ie = _(() => {
      const W = !!re("disabled"), h = !!re("readonly");
      return !(W || h);
    });
    ce(E, (W) => {
      !W.includes(le.value) && !(ne != null && ne.value) && ae();
    }), ce(F, (W) => {
      !W && !(ne != null && ne.value) && ae();
    }), ce(() => oe, (W) => {
      ue.value = W.value;
    }, {
      immediate: !0,
      deep: !0
    }), ce(ue, (W, h) => {
      W !== h && a("update:modelValue", W);
    }), ce(L, async () => {
      await Ae(), P.value = ue.value;
    }), ce(ne, (W) => {
      W && M(W);
    }, {
      immediate: !0
      // 首次执行
    });
    const B = () => {
      ie.value && (L.value = !0);
    }, V = () => {
      L.value = !1, a("popup-cancel", ue);
    }, J = (W) => {
      if (ue.value = W, L.value = !1, !ee.value)
        setTimeout(() => {
          a("dictChange", ue.value), a("popup-confirm", W);
        }, 0);
      else {
        const h = R.list.filter((T) => W.includes(T[se.format.value]));
        setTimeout(() => {
          a("dictChange", h), a("popup-confirm", W);
        }, 0);
      }
    }, ae = async () => {
      if (!le.value || ne.value && ne.value.length >= 0)
        return;
      let W = [];
      if (typeof le.value == "object") {
        N.value = le.value.type;
        const h = await m.actions.getDictDataObj(N.value);
        W = [].concat(h[N.value]);
        const {
          filters: T,
          filterType: r = se.format.value,
          reverse: c = !1
        } = le.value, v = typeof T == "string" ? T.split(",") : T;
        c ? W = W.filter((o) => !v.includes(o[r])) : W = W.filter((o) => v.includes(o[r]));
      } else {
        N.value = le.value;
        const h = await m.actions.getDictDataObj(N.value);
        W = [].concat(h[N.value]);
      }
      if (q.value && (W = q.value(W)), Z.value)
        W = W.map((h) => ({
          ...h,
          [se.format.disabled]: Z.value(h)
        }));
      else if (I.value) {
        const {
          disabledValues: h,
          disabledType: T = se.format.value,
          reverse: r = !1
        } = I.value, c = typeof h == "string" ? h.split(",") : h;
        r ? W = W.map((v) => {
          const o = JSON.parse(JSON.stringify(v));
          return o[se.format.disabled] = !c.includes(o[T]) || o[se.format.disabled], o;
        }) : W = W.map((v) => {
          const o = JSON.parse(JSON.stringify(v));
          return o[se.format.disabled] = c.includes(o[T]) || o[se.format.disabled], o;
        });
      }
      R.list = W;
    }, he = (W) => {
      R.list[W] && R.list[W][se.format.disabled] || w.value[W].toggle();
    }, Se = async () => {
      ue.value = [], await Ae(), a("dictChange", []);
    }, De = _(() => {
      const W = e.arrowDirection || e["arrow-direction"];
      return W ? `arrow-${W}` : "arrow";
    });
    ot(() => {
      ne != null && ne.value || ae();
    });
    const Oe = _(() => {
      const W = {};
      return Object.entries(e).forEach(([h, T]) => {
        if (h.startsWith("popup-")) {
          const r = h.replace("popup-", "");
          W[r] = T;
        }
        if (h.startsWith("onPopup")) {
          const r = h.replace("Popup", "");
          W[r] = T;
        }
      }), W;
    }), Le = _(() => {
      const W = {};
      return Object.entries(e).forEach(([h, T]) => {
        if (h.startsWith("cell-group-")) {
          const r = h.replace("cell-group-", "");
          W[r] = T;
        }
        if (h.startsWith("onCellGroup")) {
          const r = h.replace("CellGroup", "");
          W[r] = T;
        }
      }), W;
    }), Ye = _(() => {
      const W = {};
      return Object.entries(e).forEach(([h, T]) => {
        if (h.startsWith("cell-") && !h.startsWith("cell-group-")) {
          const r = h.replace("cell-", "");
          W[r] = T;
        }
        if (h.startsWith("onCell") && !h.startsWith("onCellGroup")) {
          const r = h.replace("Cell", "");
          W[r] = T;
        }
      }), W;
    }), Ee = _(() => {
      const W = {};
      return Object.entries(e).forEach(([h, T]) => {
        if (h.startsWith("checkbox-") && !h.startsWith("checkbox-group-")) {
          const r = h.replace("checkbox-", "");
          W[r] = T;
        }
        if (h.startsWith("onCheckbox") && !h.startsWith("onCheckboxGroup")) {
          const r = h.replace("Checkbox", "");
          W[r] = T;
        }
      }), W;
    }), ze = _(() => {
      const W = {};
      return Object.entries(e).forEach(([h, T]) => {
        if (h.startsWith("checkbox-group-")) {
          const r = h.replace("checkbox-group-", "");
          W[r] = T;
        }
        if (h.startsWith("onCheckboxGroup")) {
          const r = h.replace("CheckboxGroup", "");
          W[r] = T;
        }
      }), W;
    }), Re = _(() => {
      const W = {};
      return Object.entries(s).forEach(([h, T]) => {
        if (h.startsWith("popup-")) {
          const r = h.replace("popup-", "");
          W[r] = {
            originalName: h,
            slotContent: T
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), W;
    }), qe = _(() => {
      const W = {};
      return Object.entries(s).forEach(([h, T]) => {
        if (h.startsWith("cell-") && !h.startsWith("cell-group-")) {
          const r = h.replace("cell-", "");
          W[r] = {
            originalName: h,
            slotContent: T
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), W;
    }), O = _(() => {
      const W = {};
      return Object.entries(s).forEach(([h, T]) => {
        if (h.startsWith("cell-group-")) {
          const r = h.replace("cell-group-", "");
          W[r] = {
            originalName: h,
            slotContent: T
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), W;
    }), Y = _(() => {
      const W = {};
      return Object.entries(s).forEach(([h, T]) => {
        if (h.startsWith("checkbox-") && !h.startsWith("checkbox-group-")) {
          const r = h.replace("checkbox-", "");
          W[r] = {
            originalName: h,
            slotContent: T
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), W;
    }), S = _(() => {
      const W = {};
      return Object.entries(e).forEach(([h, T]) => {
        !h.startsWith("cell-") && !h.startsWith("onCell") && !h.startsWith("popup-") && !h.startsWith("onPopup") && !h.startsWith("checkbox-") && !h.startsWith("onCheckbox") && (f.value ? W[h] = T : h !== "class" && (h === "field-class" ? W.class = T : W[h] = T));
      }), W;
    }), w = k([]), Q = () => w.value, pe = k([]), Te = () => pe.value, je = k(null), Fe = () => je.value, Me = k(null), We = () => Me.value, it = k(null), Ie = () => it.value, ut = k(null);
    return n({ getVanCheckboxRefs: Q, getVanCellRefs: Te, getVanCellGroupRef: Fe, getVanCheckboxGroupRef: We, getVanPopupRef: Ie, getVanFieldRef: () => ut.value }), (W, h) => (fe(), we("div", In, [
      Ve(p(Xe), G({
        ref_key: "VanFieldRef",
        ref: ut
      }, S.value, {
        readonly: "",
        "is-link": ie.value && p(K),
        modelValue: z.value,
        "onUpdate:modelValue": h[0] || (h[0] = (T) => z.value = T),
        onClick: B
      }), be({ _: 2 }, [
        ve(W.$slots, (T, r, c) => ({
          name: r,
          fn: H((v) => [
            !r.startsWith("checkbox-") && !r.startsWith("cell-") && !r.startsWith("popup-") ? ge(W.$slots, r, He(G({ key: 0 }, v)), void 0, !0) : ke("", !0)
          ])
        })),
        ie.value ? {
          name: "right-icon",
          fn: H(() => {
            var T;
            return [
              p(ue) && ((T = p(ue)) != null && T.length) && p($) ? (fe(), Ce(p(Je), {
                key: 0,
                class: "van-badge__wrapper van-field__clear",
                name: "clear",
                onClick: Ke(Se, ["stop"])
              })) : tt((fe(), Ce(p(Je), {
                class: "van-badge__wrapper van-cell__right-icon",
                key: De.value,
                name: De.value
              }, null, 8, ["name"])), [
                [at, !p(K)]
              ])
            ];
          }),
          key: "0"
        } : void 0
      ]), 1040, ["is-link", "modelValue"]),
      Ve(p(mt), G({
        ref_key: "VanPopupRef",
        ref: it,
        show: p(L),
        "onUpdate:show": h[3] || (h[3] = (T) => ct(L) ? L.value = T : L = T)
      }, Oe.value, {
        round: p(y),
        position: p(j)
      }), be({
        default: H(() => [
          Ge("div", Gn, [
            Ge("button", {
              type: "button",
              class: "van-picker__cancel",
              onClick: V
            }, xe(p(u) || W.$attrs.cancelButtonText || W.$attrs["cancel-button-text"] || "取消"), 1),
            Ge("div", xn, xe(p(D) || W.$attrs.title), 1),
            Ge("button", {
              type: "button",
              class: "van-picker__confirm",
              onClick: h[1] || (h[1] = (T) => J(p(P)))
            }, xe(p(l) || W.$attrs.confirmButtonText || W.$attrs["confirm-button-text"] || "确定"), 1)
          ]),
          Ve(p(ca), G({
            ref_key: "VanCheckboxGroupRef",
            ref: Me,
            class: "checkbox-box"
          }, ze.value, {
            style: { height: p(U) },
            modelValue: p(P),
            "onUpdate:modelValue": h[2] || (h[2] = (T) => ct(P) ? P.value = T : P = T)
          }), {
            default: H(() => [
              Ve(p(ja), G({
                ref_key: "VanCellGroupRef",
                ref: je
              }, Le.value), be({
                default: H(() => [
                  (fe(!0), we(Ct, null, ve(R.list, (T, r) => (fe(), Ce(p(Qt), G({
                    ref_for: !0,
                    ref: (c) => {
                      c && (pe.value[r] = c);
                    }
                  }, Ye.value, {
                    clickable: "",
                    key: T[p(se).format.value],
                    title: T[p(se).format.label],
                    onClick: Ke((c) => he(r), ["stop"])
                  }), be({
                    "right-icon": H(() => [
                      Ve(p(da), G({
                        ref_for: !0,
                        ref: (c) => {
                          c && (w.value[r] = c);
                        }
                      }, Ee.value, {
                        style: { "pointer-events": "none" },
                        disabled: T[p(se).format.disabled],
                        name: T[p(se).format.value]
                      }), be({ _: 2 }, [
                        ve(Y.value, (c, v, o) => ({
                          name: v,
                          fn: H((g) => [
                            ge(W.$slots, c.originalName, G({ key: o }, g), void 0, !0)
                          ])
                        }))
                      ]), 1040, ["disabled", "name"])
                    ]),
                    _: 2
                  }, [
                    ve(qe.value, (c, v, o) => ({
                      name: v,
                      fn: H((g) => [
                        ge(W.$slots, c.originalName, G({ key: o }, g), void 0, !0)
                      ])
                    }))
                  ]), 1040, ["title", "onClick"]))), 128))
                ]),
                _: 2
              }, [
                ve(O.value, (T, r, c) => ({
                  name: r,
                  fn: H((v) => [
                    ge(W.$slots, T.originalName, G({ key: c }, v), void 0, !0)
                  ])
                }))
              ]), 1040)
            ]),
            _: 3
          }, 16, ["style", "modelValue"])
        ]),
        _: 2
      }, [
        ve(Re.value, (T, r, c) => ({
          name: r,
          fn: H((v) => [
            ge(W.$slots, T.originalName, G({ key: c }, v), void 0, !0)
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ]));
  }
}), Bt = /* @__PURE__ */ pt(Nn, [["__scopeId", "data-v-4ec0c8de"]]);
Bt.install = function(t, n = "Dict") {
  const i = Bt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Bt);
};
const Bn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Bt
}, Symbol.toStringTag, { value: "Module" })), Wt = /* @__PURE__ */ Object.assign({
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
  setup(t, { expose: n, emit: i }) {
    const e = i, s = t, { data: a, keyValue: d, dictType: f, disabledObj: l, filterDataFun: u, disabledDataFun: D } = Be(s);
    let y = k("");
    const j = st({ list: [] }), K = lt(m.state.dictConfig), $ = (oe) => {
      var I;
      j.list = JSON.parse(JSON.stringify(oe)), j.list.length > 0 && ((I = j.list[0]) != null && I.text) || (j.list = j.list.map((q) => ({
        text: q,
        [K.format.value]: q
      })));
    }, A = _(() => m.state.isGettingAllDictTypes), U = _(() => m.state.isGettingDictTypes);
    ce(U, (oe) => {
      !oe.includes(f.value) && !(a != null && a.value) && x();
    }), ce(A, (oe) => {
      !oe && !(a != null && a.value) && x();
    }), ce(a, (oe) => {
      oe && $(oe);
    }, {
      immediate: !0
      // 首次执行
    });
    const ne = (oe) => {
      d.value ? e("dictChange", oe) : e("dictChange", oe[K.format.value]);
    }, x = async () => {
      if (!f.value || a.value && a.value.length >= 0)
        return;
      let oe = [];
      if (typeof f.value == "object") {
        y.value = f.value.type;
        const I = await m.actions.getDictDataObj(y.value);
        oe = [].concat(I[y.value]);
        const {
          filters: q,
          filterType: Z = K.format.value,
          reverse: L = !1
        } = f.value, ue = typeof q == "string" ? q.split(",") : q;
        L ? oe = oe.filter((N) => !ue.includes(N[Z])) : oe = oe.filter((N) => ue.includes(N[Z]));
      } else {
        y.value = f.value;
        const I = await m.actions.getDictDataObj(y.value);
        oe = [].concat(I[y.value]);
      }
      if (u.value && (oe = u.value(oe)), D.value)
        oe = oe.map((I) => ({
          ...I,
          [K.format.disabled]: D.value(I)
        }));
      else if (l.value) {
        const {
          disabledValues: I,
          disabledType: q = K.format.value,
          reverse: Z = !1
        } = l.value, L = typeof I == "string" ? I.split(",") : I;
        Z ? oe = oe.map((ue) => {
          const N = JSON.parse(JSON.stringify(ue));
          return N[K.format.disabled] = !L.includes(N[q]) || N[K.format.disabled], N;
        }) : oe = oe.map((ue) => {
          const N = JSON.parse(JSON.stringify(ue));
          return N[K.format.disabled] = L.includes(N[q]) || N[K.format.disabled], N;
        });
      }
      j.list = oe, j.list = oe.map((I) => ({
        text: I[K.format.label],
        color: I[K.format.color],
        icon: I[K.format.icon],
        disabled: I[K.format.disabled],
        ...I
      }));
    };
    ot(() => {
      a != null && a.value || x();
    });
    const ee = k(null);
    return n({ getVanPopoverRef: () => ee.value }), (oe, I) => (fe(), Ce(p(Aa), G({
      ref_key: "VanPopoverRef",
      ref: ee,
      actions: j.list
    }, oe.$attrs, { onSelect: ne }), be({ _: 2 }, [
      ve(oe.$slots, (q, Z, L) => ({
        name: Z,
        fn: H((ue) => [
          ge(oe.$slots, Z, G({ key: L }, ue))
        ])
      }))
    ]), 1040, ["actions"]));
  }
});
Wt.install = function(t, n = "Dict") {
  const i = Wt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Wt);
};
const Wn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wt
}, Symbol.toStringTag, { value: "Module" })), Lt = /* @__PURE__ */ Object.assign({
  name: "DictRadio"
}, {
  __name: "index",
  props: {
    radioGroupDirection: {
      type: String,
      validate(t) {
        return ["horizontal", "vertical"].includes(t);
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
  setup(t, { expose: n, emit: i }) {
    const e = Qe(), s = et(), a = i, d = t, { radioGroupDirection: f, data: l, format: u, keyValue: D, dictType: y, modelValue: j, disabledObj: K, filterDataFun: $, disabledDataFun: A } = Be(d);
    let U = k(""), ne = k("");
    const x = st({ list: [] }), ee = lt(m.state.dictConfig), { parent: le } = nt(rt), oe = (V) => {
      if (Pe(e[V]))
        return e[V];
      if (le && Pe(le.props[V]))
        return le.props[V];
    }, I = (V) => {
      x.list = JSON.parse(JSON.stringify(V)), x.list.length > 0 && x.list[0][u.value.value] ? x.list = x.list.map((J) => ({
        [ee.format.value]: J[u.value.value],
        [ee.format.label]: J[u.value.label],
        [ee.format.disabled]: J[u.value.disabled],
        ...J
      })) : x.list = x.list.map((J) => ({
        [ee.format.value]: J,
        [ee.format.label]: J
      }));
    }, q = _(() => m.state.isGettingAllDictTypes), Z = _(() => m.state.isGettingDictTypes), L = _(() => x.list.find((V) => V[ee.format.value] === U.value)), ue = _(() => L.value ? L.value[ee.format.label] : ""), N = _(() => {
      const V = !!oe("disabled"), J = !!oe("readonly");
      return !(V || J);
    });
    ce(Z, (V) => {
      !V.includes(y.value) && !(l != null && l.value) && R();
    }), ce(q, (V) => {
      !V && !(l != null && l.value) && R();
    }), ce(() => j, (V) => {
      U.value = V.value;
    }, {
      immediate: !0,
      deep: !0
    }), ce(U, (V, J) => {
      V !== J && a("update:modelValue", V);
    }), ce(l, (V) => {
      V && I(V);
    }, {
      immediate: !0
      // 首次执行
    });
    const P = (V) => {
      if (!D.value) {
        a("dictChange", U.value), a("radio-group-change", V);
        return;
      }
      a(
        "dictChange",
        x.list.find((J) => J[ee.format.value] === U.value)
      ), a("radio-group-change", V);
    }, R = async () => {
      if (!y.value || l.value && l.value.length >= 0)
        return;
      let V = [];
      if (typeof y.value == "object") {
        ne.value = y.value.type;
        const J = await m.actions.getDictDataObj(ne.value);
        V = [].concat(J[ne.value]);
        const {
          filters: ae,
          filterType: he = ee.format.value,
          reverse: Se = !1
        } = y.value, De = typeof ae == "string" ? ae.split(",") : ae;
        Se ? V = V.filter((Oe) => !De.includes(Oe[he])) : V = V.filter((Oe) => De.includes(Oe[he]));
      } else {
        ne.value = y.value;
        const J = await m.actions.getDictDataObj(ne.value);
        V = [].concat(J[ne.value]);
      }
      if ($.value && (V = $.value(V)), A.value)
        V = V.map((J) => ({
          ...J,
          [ee.format.disabled]: A.value(J)
        }));
      else if (K.value) {
        const {
          disabledValues: J,
          disabledType: ae = ee.format.value,
          reverse: he = !1
        } = K.value, Se = typeof J == "string" ? J.split(",") : J;
        he ? V = V.map((De) => {
          const Oe = JSON.parse(JSON.stringify(De));
          return Oe[ee.format.disabled] = !Se.includes(Oe[ae]) || Oe[ee.format.disabled], Oe;
        }) : V = V.map((De) => {
          const Oe = JSON.parse(JSON.stringify(De));
          return Oe[ee.format.disabled] = Se.includes(Oe[ae]) || Oe[ee.format.disabled], Oe;
        });
      }
      x.list = V;
    };
    ot(() => {
      l != null && l.value || R();
    });
    const se = _(() => {
      const V = {};
      return Object.entries(e).forEach(([J, ae]) => {
        !J.startsWith("radio-") && !J.startsWith("onRadio") && (V[J] = ae);
      }), V;
    }), te = _(() => {
      const V = {};
      return Object.entries(e).forEach(([J, ae]) => {
        if (J.startsWith("radio-group-")) {
          const he = J.replace("radio-group-", "");
          V[he] = ae;
        }
        if (J.startsWith("onRadioGroup")) {
          const he = J.replace("RadioGroup", "");
          V[he] = ae;
        }
      }), V;
    }), re = _(() => {
      const V = {};
      return Object.entries(e).forEach(([J, ae]) => {
        if (J.startsWith("radio-") && !J.startsWith("radio-group-")) {
          const he = J.replace("radio-", "");
          V[he] = ae;
        }
        if (J.startsWith("onRadio") && !J.startsWith("onRadioGroup")) {
          const he = J.replace("Radio", "");
          V[he] = ae;
        }
      }), V;
    }), M = _(() => {
      const V = {};
      return Object.entries(s).forEach(([J, ae]) => {
        if (J.startsWith("radio-") && !J.startsWith("radio-group-")) {
          const he = J.replace("radio-", "");
          V[he] = {
            originalName: J,
            slotContent: ae
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), V;
    }), F = k([]), E = () => F.value, b = k(null), z = () => b.value, ie = k(null);
    return n({ getVanRadioRefs: E, getVanFieldRef: z, getVanRadioGroupRef: () => ie.value }), (V, J) => (fe(), Ce(p(Xe), G({
      ref_key: "VanFieldRef",
      ref: b,
      class: "van-radio-dict van-cell-dict"
    }, se.value, {
      name: "radio",
      modelValue: ue.value,
      "onUpdate:modelValue": J[1] || (J[1] = (ae) => ue.value = ae)
    }), be({
      input: H(() => [
        Ve(p(Pa), G({
          ref_key: "VanRadioGroupRef",
          ref: ie,
          modelValue: p(U),
          "onUpdate:modelValue": J[0] || (J[0] = (ae) => ct(U) ? U.value = ae : U = ae),
          disabled: !N.value
        }, te.value, {
          onChange: P,
          direction: p(f)
        }), {
          default: H(() => [
            (fe(!0), we(Ct, null, ve(x.list, (ae, he) => (fe(), Ce(p($a), G({
              ref_for: !0,
              ref: (Se) => {
                Se && (F.value[he] = Se);
              }
            }, re.value, {
              disabled: ae[p(ee).format.disabled],
              name: ae[p(ee).format.value],
              key: ae[p(ee).format.value],
              label: ae[p(ee).format.value]
            }), be({
              default: H(() => [
                Ht(xe(ae[p(ee).format.label]), 1)
              ]),
              _: 2
            }, [
              ve(M.value, (Se, De, Oe) => ({
                name: De,
                fn: H((Le) => [
                  ge(V.$slots, Se.originalName, G({ key: Oe }, Le))
                ])
              }))
            ]), 1040, ["disabled", "name", "label"]))), 128))
          ]),
          _: 3
        }, 16, ["modelValue", "disabled", "direction"])
      ]),
      _: 2
    }, [
      ve(V.$slots, (ae, he, Se) => ({
        name: he,
        fn: H((De) => [
          he.startsWith("radio-") ? ke("", !0) : ge(V.$slots, he, He(G({ key: 0 }, De)))
        ])
      }))
    ]), 1040, ["modelValue"]));
  }
});
Lt.install = function(t, n = "Dict") {
  const i = Lt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Lt);
};
const Ln = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lt
}, Symbol.toStringTag, { value: "Module" })), Mn = { class: "van-select-dict van-cell-dict van-cell vue3-vant4-dict-pd-0" }, Mt = /* @__PURE__ */ Object.assign({
  name: "DictSelect"
}, {
  __name: "index",
  props: {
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
      validator(t) {
        return ["top", "bottom", "left", "right", "center"].includes(t);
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
    }
  },
  emits: ["dictChange", "update:modelValue", "picker-confirm", "picker-cancel"],
  setup(t, { expose: n, emit: i }) {
    const { parent: e } = nt(rt), s = Qe(), a = et(), d = i, f = t, { inheritClass: l, pickerConfirmButtonText: u, pickerTitle: D, popupRound: y, popupPosition: j, showArrow: K, clearable: $, data: A, format: U, keyValue: ne, dictType: x, modelValue: ee, disabledObj: le, filterDataFun: oe, disabledDataFun: I } = Be(f);
    let q = k([]), Z = k(!1), L = k(""), ue = k(""), N = k(!1);
    const P = st({ list: [] }), R = lt(m.state.dictConfig), se = (S) => {
      if (Pe(s[S]))
        return s[S];
      if (e && Pe(e.props[S]))
        return e.props[S];
    }, te = (S) => {
      P.list = JSON.parse(JSON.stringify(S)), P.list.length > 0 && P.list[0][U.value.value] ? P.list = P.list.map((w) => ({
        [R.format.value]: w[U.value.value],
        [R.format.label]: w[U.value.label],
        disabled: !!w[U.value.disabled],
        ...w
      })) : P.list = P.list.map((w) => ({
        [R.format.value]: w,
        [R.format.label]: w
      })), se("required") || P.list.unshift({
        [R.format.value]: "pleaseSelect",
        [R.format.label]: "请选择"
      });
    }, re = _(() => m.state.isGettingAllDictTypes), M = _(() => m.state.isGettingDictTypes), F = _(() => P.list.find((S) => S[R.format.value] === L.value)), E = _(() => F.value ? F.value[R.format.label] : ""), b = _(() => {
      const S = !!se("disabled"), w = !!se("readonly");
      return !(S || w);
    });
    ce(M, (S) => {
      !S.includes(x.value) && !(A != null && A.value) && V();
    }), ce(re, (S) => {
      !S && !(A != null && A.value) && V();
    }), ce(() => ee, (S) => {
      L.value = S.value;
    }, {
      immediate: !0,
      deep: !0
    }), ce(L, (S, w) => {
      S !== w && d("update:modelValue", S);
    }), ce(Z, async (S) => {
      S || (N.value = !0, Ee.value.confirm()), await Ae(), setTimeout(() => {
        q.value = L.value ? [L.value] : [];
      }, 0);
    }), ce(A, (S) => {
      S && te(S);
    }, {
      immediate: !0
      // 首次执行
    });
    const z = () => {
      b.value && (Z.value = !0);
    }, ie = (S) => {
      Z.value = !1, d("picker-cancel", S);
    }, B = (S) => {
      if (N.value) {
        N.value = !1;
        return;
      }
      const w = S.selectedOptions[0];
      if (L.value = w[R.format.value] === "pleaseSelect" ? "" : w[R.format.value], Z.value = !1, !ne.value)
        setTimeout(() => {
          d("dictChange", L.value), d("picker-confirm", S);
        }, 0);
      else {
        let Q = {
          [R.format.value]: "",
          [R.format.label]: ""
        };
        S[R.format.value] !== "pleaseSelect" && (Q = w), setTimeout(() => {
          d("dictChange", Q), d("picker-confirm", S);
        }, 0);
      }
    }, V = async () => {
      if (!x.value || A.value && A.value.length >= 0)
        return;
      let S = [];
      if (typeof x.value == "object") {
        ue.value = x.value.type;
        const w = await m.actions.getDictDataObj(ue.value);
        S = [].concat(w[ue.value]);
        const {
          filters: Q,
          filterType: pe = R.format.value,
          reverse: Te = !1
        } = x.value, je = typeof Q == "string" ? Q.split(",") : Q;
        Te ? S = S.filter((Fe) => !je.includes(Fe[pe])) : S = S.filter((Fe) => je.includes(Fe[pe]));
      } else {
        ue.value = x.value;
        const w = await m.actions.getDictDataObj(ue.value);
        S = [].concat(w[ue.value]);
      }
      if (oe.value && (S = oe.value(S)), I.value)
        S = S.map((w) => ({
          ...w,
          [R.format.disabled]: I.value(w)
        }));
      else if (le.value) {
        const {
          disabledValues: w,
          disabledType: Q = R.format.value,
          reverse: pe = !1
        } = le.value, Te = typeof w == "string" ? w.split(",") : w;
        pe ? S = S.map((je) => {
          const Fe = JSON.parse(JSON.stringify(je));
          return Fe[R.format.disabled] = !Te.includes(Fe[Q]) || Fe[R.format.disabled], Fe;
        }) : S = S.map((je) => {
          const Fe = JSON.parse(JSON.stringify(je));
          return Fe[R.format.disabled] = Te.includes(Fe[Q]) || Fe[R.format.disabled], Fe;
        });
      }
      P.list = S, se("required") || P.list.unshift({
        [R.format.value]: "pleaseSelect",
        [R.format.label]: "请选择"
      });
    };
    ot(() => {
      A != null && A.value || V();
    });
    const J = k({
      text: R.format.label,
      value: R.format.value
    }), ae = async () => {
      L.value = "", await Ae(), d("dictChange", L.value);
    }, he = _(() => {
      const S = {};
      return Object.entries(a).forEach(([w, Q]) => {
        if (w.startsWith("picker-")) {
          const pe = w.replace("picker-", "");
          S[pe] = {
            originalName: w,
            slotContent: Q
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), S;
    }), Se = _(() => {
      const S = {};
      return Object.entries(s).forEach(([w, Q]) => {
        if (w.startsWith("picker-")) {
          const pe = w.replace("picker-", "");
          S[pe] = Q;
        }
        if (w.startsWith("onPicker")) {
          const pe = w.replace("Picker", "");
          S[pe] = Q;
        }
      }), S;
    }), De = _(() => {
      const S = {};
      return Object.entries(s).forEach(([w, Q]) => {
        if (w.startsWith("popup-")) {
          const pe = w.replace("popup-", "");
          S[pe] = Q;
        }
        if (w.startsWith("onPopup")) {
          const pe = w.replace("Popup", "");
          S[pe] = Q;
        }
      }), S;
    }), Oe = _(() => {
      const S = {};
      return Object.entries(a).forEach(([w, Q]) => {
        if (w.startsWith("popup-")) {
          const pe = w.replace("popup-", "");
          S[pe] = {
            originalName: w,
            slotContent: Q
            // 可选：保留原始插槽内容，模板中也可直接用 slots[originalName]
          };
        }
      }), S;
    }), Le = _(() => {
      const S = {};
      return Object.entries(s).forEach(([w, Q]) => {
        !w.startsWith("picker-") && !w.startsWith("onPicker") && !w.startsWith("popup-") && !w.startsWith("onPopup") && (l.value ? S[w] = Q : w !== "class" && (w === "field-class" ? S.class = Q : S[w] = Q));
      }), S;
    }), Ye = _(() => {
      const S = s.arrowDirection || s["arrow-direction"];
      return S ? `arrow-${S}` : "arrow";
    }), Ee = k(null), ze = () => Ee.value, Re = k(null), qe = () => Re.value, O = k(null);
    return n({ getVanFieldRef: () => O.value, getVanPopupRef: qe, getVanPickerRef: ze }), (S, w) => (fe(), we("div", Mn, [
      Ve(p(Xe), G({
        ref_key: "VanFieldRef",
        ref: O
      }, Le.value, {
        readonly: "",
        "is-link": b.value && p(K),
        modelValue: E.value,
        "onUpdate:modelValue": w[0] || (w[0] = (Q) => E.value = Q),
        onClick: z
      }), be({ _: 2 }, [
        ve(S.$slots, (Q, pe, Te) => ({
          name: pe,
          fn: H((je) => [
            !pe.startsWith("picker-") && !pe.startsWith("popup-") ? ge(S.$slots, pe, He(G({ key: 0 }, je))) : ke("", !0)
          ])
        })),
        b.value ? {
          name: "right-icon",
          fn: H(() => [
            p(L) && p($) ? (fe(), Ce(p(Je), {
              key: 0,
              class: "van-badge__wrapper van-field__clear",
              name: "clear",
              onClick: Ke(ae, ["stop"])
            })) : tt((fe(), Ce(p(Je), {
              class: "van-badge__wrapper van-cell__right-icon",
              key: Ye.value,
              name: Ye.value
            }, null, 8, ["name"])), [
              [at, !p(K)]
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["is-link", "modelValue"]),
      Ve(p(mt), G({
        ref_key: "VanPopupRef",
        ref: Re,
        show: p(Z),
        "onUpdate:show": w[2] || (w[2] = (Q) => ct(Z) ? Z.value = Q : Z = Q)
      }, De.value, {
        round: p(y),
        position: p(j)
      }), be({
        default: H(() => [
          Ve(p(Ra), G({
            ref_key: "VanPickerRef",
            ref: Ee,
            modelValue: p(q),
            "onUpdate:modelValue": w[1] || (w[1] = (Q) => ct(q) ? q.value = Q : q = Q),
            "confirm-button-text": p(u) || S.$attrs.confirmButtonText || S.$attrs["confirm-button-text"] || "确定",
            "cancel-button-text": t.pickerCancelButtonText || S.$attrs.cancelButtonText || S.$attrs["cancel-button-text"] || "取消",
            title: p(D) || S.$attrs.title,
            "columns-field-names": J.value
          }, Se.value, {
            "show-toolbar": "",
            "value-key": p(R).format.label,
            columns: P.list,
            onCancel: ie,
            onConfirm: B
          }), be({ _: 2 }, [
            ve(he.value, (Q, pe, Te) => ({
              name: pe,
              fn: H((je) => [
                ge(S.$slots, Q.originalName, G({ key: Te }, je))
              ])
            }))
          ]), 1040, ["modelValue", "confirm-button-text", "cancel-button-text", "title", "columns-field-names", "value-key", "columns"])
        ]),
        _: 2
      }, [
        ve(Oe.value, (Q, pe, Te) => ({
          name: pe,
          fn: H((je) => [
            ge(S.$slots, Q.originalName, G({ key: Te }, je))
          ])
        }))
      ]), 1040, ["show", "round", "position"])
    ]));
  }
});
Mt.install = function(t, n = "Dict") {
  const i = Mt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Mt);
};
const Kn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mt
}, Symbol.toStringTag, { value: "Module" })), Kt = /* @__PURE__ */ Object.assign({
  name: "DictTabs"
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
  setup(t, { expose: n, emit: i }) {
    const e = i, s = t, { tabTitleClass: a, tabTitleStyle: d, tabDisabled: f, tabObj: l, data: u, format: D, keyValue: y, dictType: j, disabledObj: K, filterDataFun: $, disabledDataFun: A } = Be(s);
    let U = k("");
    const ne = st({ list: [] }), x = lt(m.state.dictConfig), ee = _(() => m.state.isGettingAllDictTypes), le = _(() => m.state.isGettingDictTypes);
    ce(le, (N) => {
      !N.includes(j.value) && !(u != null && u.value) && I();
    }), ce(ee, (N) => {
      !N && !(u != null && u.value) && I();
    }), ce(u, async (N) => {
      if (!N)
        return;
      let P = JSON.parse(JSON.stringify(N));
      P.length > 0 && P[0][D.value.value] ? P = P.map((R) => ({
        [x.format.value]: R[D.value.value],
        [x.format.label]: R[D.value.label],
        [x.format.disabled]: R[D.value.disabled],
        ...R
      })) : P = P.map((R) => ({
        [x.format.value]: R,
        [x.format.label]: R
      })), setTimeout(async () => {
        var R;
        ne.list = P, await Ae(), (R = q.value) == null || R.resize();
      }, 300);
    }, {
      immediate: !0
      // 首次执行
    });
    const oe = async (N) => {
      if (N.disabled) {
        e("click-tab", N);
        return;
      }
      if (!y.value)
        e("dictChange", N.name);
      else {
        const P = ne.list.find((R) => R[x.format.value] === N.name);
        e("dictChange", P);
      }
      e("click-tab", N);
    }, I = async () => {
      if (!j.value || u.value && u.value.length >= 0)
        return;
      let N = [];
      if (typeof j.value == "object") {
        U.value = j.value.type;
        const P = await m.actions.getDictDataObj(U.value);
        N = [].concat(P[U.value]);
        const {
          filters: R,
          filterType: se = x.format.value,
          reverse: te = !1
        } = j.value, re = typeof R == "string" ? R.split(",") : R;
        te ? N = N.filter((M) => !re.includes(M[se])) : N = N.filter((M) => re.includes(M[se]));
      } else {
        U.value = j.value;
        const P = await m.actions.getDictDataObj(U.value);
        N = [].concat(P[U.value]);
      }
      if ($.value && (N = $.value(N)), A.value)
        N = N.map((P) => ({
          ...P,
          [x.format.disabled]: A.value(P)
        }));
      else if (K.value) {
        const {
          disabledValues: P,
          disabledType: R = x.format.value,
          reverse: se = !1
        } = K.value, te = typeof P == "string" ? P.split(",") : P;
        se ? N = N.map((re) => {
          const M = JSON.parse(JSON.stringify(re));
          return M[x.format.disabled] = !te.includes(M[R]) || M[x.format.disabled], M;
        }) : N = N.map((re) => {
          const M = JSON.parse(JSON.stringify(re));
          return M[x.format.disabled] = te.includes(M[R]) || M[x.format.disabled], M;
        });
      }
      N = N.map((P) => (l.value[P[x.format.value]] && (P = Object.assign(P, l.value[P[x.format.value]])), P.showZeroBadge = P.showZeroBadge !== !1, {
        ...P
      })), setTimeout(async () => {
        var P;
        ne.list = N, await Ae(), (P = q.value) == null || P.resize();
      }, 0);
    };
    ot(() => {
      u != null && u.value || I();
    });
    const q = k(null), Z = () => q.value, L = k([]);
    return n({ getVanTabsRef: Z, getVanTabRefs: () => L.value }), (N, P) => (fe(), Ce(p(Ea), G({
      ref_key: "VanTabsRef",
      ref: q
    }, N.$attrs, { onClickTab: oe }), be({
      default: H(() => [
        (fe(!0), we(Ct, null, ve(ne.list, (R, se) => (fe(), Ce(p(Ia), {
          ref_for: !0,
          ref: (te) => {
            te && (L.value[se] = te);
          },
          disabled: p(f) || R[p(x).format.disabled],
          name: R[p(x).format.value],
          key: `tab-${se}-${R[p(x).format.value]}`,
          title: R[p(x).format.label],
          "title-class": R.titleClass || p(a),
          "title-style": R.titleStyle || p(d),
          "show-zero-badge": R.showZeroBadge,
          dot: R.dot,
          badge: R.badge,
          url: R.url,
          to: R.to,
          replace: R.replace
        }, {
          default: H((te) => [
            ge(N.$slots, "tab-default-" + R[p(x).format.value], G({
              key: `tab-default-${se}-${R[p(x).format.value]}`
            }, te))
          ]),
          _: 2
        }, 1032, ["disabled", "name", "title", "title-class", "title-style", "show-zero-badge", "dot", "badge", "url", "to", "replace"]))), 128))
      ]),
      _: 2
    }, [
      ve(N.$slots, (R, se, te) => ({
        name: se,
        fn: H((re) => [
          se.startsWith("tab-") ? ke("", !0) : ge(N.$slots, se, He(G({ key: 0 }, re)))
        ])
      }))
    ]), 1040));
  }
});
Kt.install = function(t, n = "Dict") {
  const i = Kt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Kt);
};
const Jn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Kt
}, Symbol.toStringTag, { value: "Module" })), Jt = /* @__PURE__ */ Object.assign({
  name: "DictTag"
}, {
  __name: "index",
  props: {
    modelValue: {
      type: [String, Number],
      required: !0
    },
    dictType: {
      type: [String],
      required: !0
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
    }
  },
  setup(t, { expose: n }) {
    const i = t, { modelValue: e, dictType: s, judgeTypeFun: a, type: d, judgeColorFun: f, color: l, judgeDisabledFun: u, disabled: D } = Be(i), y = lt(m.state.dictConfig), j = _(() => a.value ? a.value(e.value) : d.value ? d.value : A.value && A.value[y.format.type] ? A.value[y.format.type] : "primary"), K = _(() => f.value ? f.value(e.value) : l.value ? l.value : A.value && A.value[y.format.color] ? A.value[y.format.color] : ""), $ = _(() => A.value && A.value[y.format.disabled] ? A.value[y.format.disabled] : u.value ? u.value(e.value) : !!D.value);
    let A = k(null), U = k(null);
    ua(() => {
      ea(e.value, s.value).then((ee) => {
        A.value = ee, U.value = ee[y.format.label];
      });
    });
    const ne = k(null);
    return n({ getVanTagRef: () => ne.value }), (ee, le) => (fe(), Ce(p(Ga), G({
      class: "van-tag-dict",
      ref_key: "VanTagRef",
      ref: ne,
      type: j.value,
      color: K.value,
      disabled: $.value
    }, ee.$attrs), be({
      default: H(() => [
        Ht(xe(p(U)), 1)
      ]),
      _: 2
    }, [
      ve(ee.$slots, (oe, I, q) => ({
        name: I,
        fn: H((Z) => [
          ge(ee.$slots, I, G({ key: q }, Z))
        ])
      }))
    ]), 1040, ["type", "color", "disabled"]));
  }
});
Jt.install = function(t, n = "Dict") {
  const i = Jt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Jt);
};
const Yn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Jt
}, Symbol.toStringTag, { value: "Module" }));
Dt.install = function(t, n = "Dict") {
  const i = Dt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Dt);
};
const Un = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dt
}, Symbol.toStringTag, { value: "Module" }));
Vt.install = function(t, n = "Dict") {
  const i = Vt.name.slice(4), e = Ne(i);
  for (let a = 0; a < e.length; a++)
    m.mutations.ADD_NEED_IMPORT_STYLES(e[a]);
  const s = n + i;
  t.component(s, Vt);
};
const zn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vt
}, Symbol.toStringTag, { value: "Module" })), oa = /* @__PURE__ */ Object.assign({
  "./van-action-sheet-dict/index.js": Ma,
  "./van-button-dict/index.js": za,
  "./van-calendar-dict/index.js": Ha,
  "./van-cascader-dict/index.js": tn,
  "./van-cell-dict/index.js": on,
  "./van-checkbox-dict/index.js": un,
  "./van-date-dict/index.js": pn,
  "./van-date-picker-dict/index.js": On,
  "./van-date-range-dict/index.js": Fn,
  "./van-datetime-dict/index.js": kn,
  "./van-dropdown-item-dict/index.js": wn,
  "./van-field-dict/index.js": Pn,
  "./van-list-dict/index.js": En,
  "./van-multiple-select-dict/index.js": Bn,
  "./van-popover-dict/index.js": Wn,
  "./van-radio-dict/index.js": Ln,
  "./van-select-dict/index.js": Kn,
  "./van-tabs-dict/index.js": Jn,
  "./van-tag-dict/index.js": Yn,
  "./van-time-dict/index.js": Un,
  "./van-time-range-dict/index.js": zn
});
let ba = [];
Object.keys(oa).forEach((t) => {
  ba.push(oa[t].default);
});
const qn = () => m.state.dictConfig, Zn = (t) => m.state.dictConfig[t], Hn = () => m.state.dictCodes, Qn = (t) => m.state.dictCodes[t], Xn = (t, n, i) => {
  const { format: e } = m.state.dictConfig, s = m.state.dictCodes;
  let a = [];
  if (!s || !s[n])
    m.actions.getDictDataObj(n).then((d) => {
      if (a = d[n], !a)
        return;
      const f = a.find((l) => l[e.value] === t);
      return f ? f[e.label] : i ?? "";
    });
  else {
    a = s[n];
    const d = a.find((f) => f[e.value] === t);
    return d ? d[e.label] : i ?? "";
  }
}, er = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFun: (l, u) => l.map((D) => D[u.label]).join(","),
    spacer: ","
  };
  Object.assign(e, i);
  let s = [];
  Array.isArray(t) ? s = t : typeof t == "string" && (s = t.split(e.spacer));
  const { format: a } = m.state.dictConfig, d = m.state.dictCodes;
  let f = [];
  if (!d || !d[n])
    m.actions.getDictDataObj(n).then((l) => {
      if (f = l[n], !f)
        return;
      const u = Ft(
        s,
        f,
        a,
        e.defaultVal
      );
      return u && u.length > 0 ? e.formatFun(u, a) : e.defaultVal;
    });
  else {
    f = d[n];
    const l = Ft(
      s,
      f,
      a,
      e.defaultVal
    );
    return l && l.length > 0 ? e.formatFun(l, a) : e.defaultVal;
  }
}, tr = (t, n, i) => {
  const { format: e } = m.state.dictConfig, s = m.state.dictCodes;
  let a = [];
  if (!s || !s[n])
    m.actions.getDictDataObj(n).then((d) => {
      if (a = d[n], !a)
        return;
      const f = a.find((l) => l[e.label] === t);
      return f ? f[e.value] : i ?? "";
    });
  else {
    a = s[n];
    const d = a.find((f) => f[e.label] === t);
    return d ? d[e.value] : i ?? "";
  }
}, ar = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFun: (l, u) => l.map((D) => D[u.value]).join(","),
    spacer: ","
  };
  Object.assign(e, i);
  let s = [];
  Array.isArray(t) ? s = t : typeof t == "string" && (s = t.split(e.spacer));
  const { format: a } = m.state.dictConfig, d = m.state.dictCodes;
  let f = [];
  if (!d || !d[n])
    m.actions.getDictDataObj(n).then((l) => {
      if (f = l[n], !f)
        return;
      const u = kt(
        s,
        f,
        a,
        e.defaultVal
      );
      return u && u.length > 0 ? e.formatFun(u, a) : e.defaultVal;
    });
  else {
    f = d[n];
    const l = kt(
      s,
      f,
      a,
      e.defaultVal
    );
    return l && l.length > 0 ? e.formatFun(l, a) : e.defaultVal;
  }
}, nr = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFun: (l, u) => l.map((D) => D[u.labelField]).join("/"),
    treeSetting: {}
  };
  Object.assign(e, i);
  const { treeSetting: s } = m.state.dictConfig, a = Object.assign(s, e.treeSetting), d = m.state.dictCodes;
  let f = [];
  if (!d || !d[n])
    m.actions.getDictDataObj(n).then((l) => {
      if (f = l[n], !f)
        return new Error(`不存在类型为：${n} 的字典字段，请确认后再填写`);
      const u = f.find((D) => D[a.valueField] === t);
      return u ? e.formatFun(
        ft(
          u[a.idField],
          f,
          a
        ),
        a
      ) : e.defaultVal;
    });
  else {
    f = d[n];
    const l = f.find((u) => u[a.valueField] === t);
    return l ? e.formatFun(
      ft(
        l[a.idField],
        f,
        a
      ),
      a
    ) : e.defaultVal;
  }
}, rr = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFunIn: (u, D) => u.map((y) => y[D.labelField]).join("/"),
    treeSetting: {},
    formatFunOut: (u) => u.join(","),
    spacer: ","
  };
  Object.assign(e, i);
  let s = [];
  Array.isArray(t) ? s = t : typeof t == "string" && (s = t.split(e.spacer));
  const { treeSetting: a } = m.state.dictConfig, d = Object.assign(a, e.treeSetting), f = m.state.dictCodes;
  let l = [];
  if (!f || !f[n])
    m.actions.getDictDataObj(n).then((u) => {
      if (l = u[n], !l)
        return new Error(`不存在类型为：${n} 的字典字段，请确认后再填写`);
      const D = Pt(
        s,
        l,
        e.defaultVal,
        e.formatFunIn,
        d
      );
      return D && D.length > 0 ? e.formatFunOut(D) : e.defaultVal;
    });
  else {
    l = f[n];
    const u = Pt(
      s,
      l,
      e.defaultVal,
      e.formatFunIn,
      d
    );
    return u && u.length > 0 ? e.formatFunOut(u) : e.defaultVal;
  }
}, sr = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFun: (l, u) => l.map((D) => D[u.valueField]).join("/"),
    treeSetting: {}
  };
  Object.assign(e, i);
  const { treeSetting: s } = m.state.dictConfig, a = Object.assign(s, e.treeSetting), d = m.state.dictCodes;
  let f = [];
  if (!d || !d[n])
    m.actions.getDictDataObj(n).then((l) => {
      if (f = l[n], !f)
        return new Error(`不存在类型为：${n} 的字典字段，请确认后再填写`);
      const u = f.find((D) => D[a.labelField] === t);
      return u ? e.formatFun(
        gt(
          u[a.labelField],
          f,
          a
        ),
        a
      ) : e.defaultVal;
    });
  else {
    f = d[n];
    const l = f.find((u) => u[a.labelField] === t);
    return l ? e.formatFun(
      gt(
        l[a.labelField],
        f,
        a
      ),
      a
    ) : e.defaultVal;
  }
}, lr = (t, n, i) => {
  const e = {
    defaultVal: "",
    formatFunIn: (u, D) => u.map((y) => y[D.valueField]).join("/"),
    treeSetting: {},
    formatFunOut: (u) => u.join(","),
    spacer: ","
  };
  Object.assign(e, i);
  let s = [];
  Array.isArray(t) ? s = t : typeof t == "string" && (s = t.split(e.spacer));
  const { treeSetting: a } = m.state.dictConfig, d = Object.assign(a, e.treeSetting), f = m.state.dictCodes;
  let l = [];
  if (!f || !f[n])
    m.actions.getDictDataObj(n).then((u) => {
      if (l = u[n], !l)
        return new Error(`不存在类型为：${n} 的字典字段，请确认后再填写`);
      const D = $t(
        s,
        l,
        e.defaultVal,
        e.formatFunIn,
        d
      );
      return D && D.length > 0 ? e.formatFunOut(D) : e.defaultVal;
    });
  else {
    l = f[n];
    const u = $t(
      s,
      l,
      e.defaultVal,
      e.formatFunIn,
      d
    );
    return u && u.length > 0 ? e.formatFunOut(u) : e.defaultVal;
  }
}, jr = qn, Ar = Zn, Pr = Hn, $r = Qn, Rr = Ka, Er = fa, Ir = Ja, Gr = Ya, xr = Ua, Nr = ea, Br = Xn, Wr = er, Lr = tr, Mr = ar, Kr = Wa, Jr = _t, Yr = ha, Ur = ma, zr = va, qr = ga, Zr = bt, Hr = ye, Qr = vt, Xr = ta, es = ft, ts = gt, as = Zt, ns = an, rs = nn, ss = pa, ls = rn, os = nr, is = sr, us = rr, cs = lr;
let Yt = null, Ut = null;
async function ia(t) {
  var f;
  const n = t.storage.getItem(t.dictDataKey) || "{}", i = JSON.parse(n), e = t.usuallyGetDictTypes ? t.usuallyGetDictTypes.split(",") : [], s = Object.keys(t.localDictCodes), a = e.filter((l) => s.includes(l) ? (console.warn(`注意：usuallyGetDictTypes配置与本地字典配置的字典类型${l}冲突`), !1) : !0);
  let d = [];
  if (t.usuallyGetDictTypesByApi)
    d = a;
  else if (a.length > 0)
    for (let l = 0; l < a.length; l++)
      i[a[l]] || d.push(a[l]);
  if (n === "{}" || t.isGetAll || d.length > 0) {
    let l, u;
    if (t.isGetAll)
      u = "", m.mutations.SETTING_ISGETTING_ALL_DICT_TYPES(!0), l = await t.getDictCodeApi(
        t.formatterRequest(t.query)
      ), m.mutations.SETTING_ISGETTING_ALL_DICT_TYPES(!1);
    else if (d.length > 0) {
      const $ = d.join(",");
      m.mutations.ADD_IS_EGTTING_DICT_TYPES($), l = await t.getDictCodeApi(
        t.formatterRequest(t.query, $)
      ), m.mutations.REMOVE_IS_EGTTING_DICT_TYPES($);
    }
    const D = t.formatterDictList(l, u), y = t.formatterDictVersion(l);
    t.storage.setItem(t.versionKey, y);
    const j = Object.assign(m.state.dictCodes, D), K = ht(j, t.filterDataFun, t.disabledDataFun, (f = t == null ? void 0 : t.format) == null ? void 0 : f.disabled);
    m.mutations.SET_DICT_CODES(K), t.storage.setItem(t.dictDataKey, JSON.stringify(K));
  }
}
const or = Nt, ir = Wt, ur = Ot, cr = Rt, dr = wt, fr = jt, pr = At, vr = Et, mr = yt, gr = It, hr = Tt, br = St, yr = Gt, Dr = xt, Sr = Bt, Tr = Lt, Vr = Mt, Cr = Kt, _r = Jt, Or = Dt, Fr = Vt;
let ds = {
  List: or,
  Popover: ir,
  ActionSheet: ur,
  Cell: cr,
  Button: dr,
  Calendar: fr,
  Cascader: pr,
  Checkbox: vr,
  Date: mr,
  DatePicker: gr,
  DateRange: hr,
  Datetime: br,
  DropdownItem: yr,
  Field: Dr,
  MultipleSelect: Sr,
  Radio: Tr,
  Select: Vr,
  Tabs: Cr,
  Tag: _r,
  Time: Or,
  TimeRange: Fr,
  async install(t, n) {
    var D, y;
    const i = {
      autoRegisterComponent: !1,
      // 是否自动引入组件
      componentsPreFix: "Dict",
      // 组件名前缀 autoRegisterComponent为false时 此配置无效
      getLoginStatusFunc: () => !0,
      loginStatusChangeFunc: null,
      //组件过滤数据 配置
      filterDataFun: (j) => j,
      //组件禁用数据 配置
      disabledDataFun: (j) => !1,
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
      formatterRequest: (j, K) => K ? { [j]: K } : { [j]: "" },
      formatterDictList: (j, K) => !j || !j.dictData ? {} : j.dictData,
      formatterDictVersion: (j) => !j || !j.version ? "unknow" : j.version,
      version: "unknow",
      storage: localStorage,
      usuallyGetDictTypes: "",
      usuallyGetDictTypesByApi: !1,
      isGetAll: !1,
      localDictCodes: {}
      //本地数据
    };
    n.format = Object.assign(i.format, n.format), n.treeSetting = Object.assign(
      i.treeSetting,
      n.treeSetting
    ), n.treeSetting.labelField = n.treeSetting.labelField || n.format.label, n.treeSetting.valueField = n.treeSetting.valueField || n.format.value, n.treeSetting.levelField = 0;
    const e = Object.assign(i, n);
    m.mutations.SET_DICT_SETTING(e);
    const s = JSON.parse(e.storage.getItem(e.dictDataKey)) || {};
    let a = JSON.parse(JSON.stringify(e.localDictCodes));
    a = Object.assign(s, a);
    const d = ht(a, e.filterDataFun, e.disabledDataFun, (D = e == null ? void 0 : e.format) == null ? void 0 : D.disabled);
    e.storage.setItem(e.dictDataKey, JSON.stringify(d)), m.mutations.SET_DICT_CODES(d);
    const f = e.storage.getItem(e.versionKey);
    if (e.version !== f) {
      e.storage.removeItem(e.dictDataKey), e.storage.setItem(e.versionKey, e.version);
      const j = JSON.parse(JSON.stringify(e.localDictCodes)), K = ht(j, e.filterDataFun, e.disabledDataFun, (y = e == null ? void 0 : e.format) == null ? void 0 : y.disabled);
      e.storage.setItem(e.dictDataKey, JSON.stringify(K)), m.mutations.SET_DICT_CODES(K);
    }
    e.getLoginStatusFunc() && (e.isGetAll || e.usuallyGetDictTypes) && ia(e), e.autoRegisterComponent && ba.forEach((j) => {
      const K = vanDateDict.name.slice(4), $ = e.componentsPreFix + K;
      t.component($, j);
    });
    const l = st({
      hadLogin: _(() => m.state.dictConfig.getLoginStatusFunc())
    });
    (() => {
      Yt && (Yt(), Yt = null), Ut && (Ut(), Ut = null), Yt = ce(
        () => l.hadLogin,
        (j) => {
          e.loginStatusChangeFunc && e.loginStatusChangeFunc(j), j && (e.isGetAll || e.usuallyGetDictTypes) && ia(e);
        },
        { immediate: !1 }
      ), Ut = ce(
        () => m.state.needImportStyles,
        (j) => {
          console.log("请手动复制以下样式并引入项目：");
          const $ = La(j).map((A) => `import "${A}"`).join(`
`);
          console.log($);
        },
        { immediate: !1, deep: !0 }
      );
    })();
  }
};
export {
  ur as ActionSheet,
  dr as Button,
  fr as Calendar,
  pr as Cascader,
  cr as Cell,
  vr as Checkbox,
  mr as Date,
  gr as DatePicker,
  hr as DateRange,
  br as Datetime,
  yr as DropdownItem,
  Dr as Field,
  or as List,
  Sr as MultipleSelect,
  ir as Popover,
  Tr as Radio,
  Vr as Select,
  Cr as Tabs,
  _r as Tag,
  Or as Time,
  Fr as TimeRange,
  ds as default,
  Zr as desensitization,
  Kr as dictResolver,
  Hr as formatDate,
  Ir as getCodeByLabel,
  Lr as getCodeByLabelFilter,
  Gr as getCodeByLabels,
  Mr as getCodeByLabelsFilter,
  jr as getDictConfig,
  Ar as getDictConfigByKey,
  Pr as getDictData,
  $r as getDictDataByKey,
  xr as getDictObjByDictTypes,
  Nr as getItemByCode,
  Rr as getLabelByCode,
  Br as getLabelByCodeFilter,
  Er as getLabelByCodes,
  Wr as getLabelByCodesFilter,
  rs as getTreeCodeByLabel,
  is as getTreeCodeByLabelFilter,
  ls as getTreeCodeByLabels,
  cs as getTreeCodeByLabelsFilter,
  es as getTreeItemByCode,
  ts as getTreeItemByLabel,
  ns as getTreeLabelByCode,
  os as getTreeLabelByCodeFilter,
  ss as getTreeLabelByCodes,
  us as getTreeLabelByCodesFilter,
  as as getTreePathByValue,
  Qr as isDate,
  Xr as listToTree,
  Jr as mask,
  Yr as maskAddress,
  Ur as maskIdCard,
  zr as maskName,
  qr as maskPhone
};
