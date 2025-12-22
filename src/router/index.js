import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
      meta: {
        title: 'home',
        hidden: true,
      },
    },
    {
      path: '/list',
      name: 'dictListDemo',
      component: () => import('../views/list/index.vue'),
      meta: {
        title: 'dict-list',
        hidden: false,
      },
    },
    {
      path: '/button',
      name: 'dictButtonDemo',
      component: () => import('../views/button/index.vue'),
      meta: {
        title: 'dict-button',
        hidden: false,
      },
    },
    {
      path: '/buttons',
      name: 'dictButtonsDemo',
      component: () => import('../views/buttons/index.vue'),
      meta: {
        title: 'dict-buttons',
        hidden: false,
      },
    },
    {
      path: '/action-sheet',
      name: 'dictActionSheetDemo',
      component: () => import('../views/action-sheet/index.vue'),
      meta: {
        title: 'dict-action-sheet',
        hidden: false,
      },
    },
    {
      path: '/popover',
      name: 'dictPopoverDemo',
      component: () => import('../views/popover/index.vue'),
      meta: {
        title: 'dict-popover',
        hidden: false,
      },
    },
    {
      path: '/tag',
      name: 'dictTagDemo',
      component: () => import('../views/tag/index.vue'),
      meta: {
        title: 'dict-tag',
        hidden: false,
      },
    },
    {
      path: '/text',
      name: 'dictTextDemo',
      component: () => import('../views/text/index.vue'),
      meta: {
        title: 'dict-text',
        hidden: false,
      },
    },
    {
      path: '/field',
      name: 'dictFieldDemo',
      component: () => import('../views/field/index.vue'),
      meta: {
        title: 'dict-field',
        hidden: false,
      },
    },
    {
      path: '/cell',
      name: 'dictCellDemo',
      component: () => import('../views/cell/index.vue'),
      meta: {
        title: 'dict-cell',
        hidden: false,
      },
    },
    {
      path: '/cells',
      name: 'dictCellsDemo',
      component: () => import('../views/cells/index.vue'),
      meta: {
        title: 'dict-cells',
        hidden: false,
      },
    },
    {
      path: '/select',
      name: 'dictSelectDemo',
      component: () => import('../views/select/index.vue'),
      meta: {
        title: 'dict-select',
        hidden: false,
      },
    },
    {
      path: '/select-demo',
      name: 'dictSelect2Demo',
      component: () => import('../views/select/demo.vue'),
      meta: {
        title: 'dict-select-demo',
        hidden: true,
      },
    },
    {
      path: '/multiple-select',
      name: 'dictMultipleSelectDemo',
      component: () => import('../views/multiple-select/index.vue'),
      meta: {
        title: 'dict-multiple-select',
        hidden: false,
      },
    },
    {
      path: '/radio',
      name: 'dictRadioDemo',
      component: () => import('../views/radio/index.vue'),
      meta: {
        title: 'dict-radio',
        hidden: false,
      },
    },
    {
      path: '/checkbox',
      name: 'dictCheckboxDemo',
      component: () => import('../views/checkbox/index.vue'),
      meta: {
        title: 'dict-checkbox',
        hidden: false,
      },
    },
    {
      path: '/tabs',
      name: 'DictTabsDemo',
      component: () => import('../views/tabs/index.vue'),
      meta: {
        title: 'dict-tabs',
        hidden: false,
      },
    },
    {
      path: '/dropdown-item',
      name: 'DictDropdownItemDemo',
      component: () => import('../views/dropdown-item/index.vue'),
      meta: {
        title: 'dict-dropdown-item',
        hidden: false,
      },
    },
    {
      path: '/dropdown-menu',
      name: 'DictDropdownMenuDemo',
      component: () => import('../views/dropdown-menu/index.vue'),
      meta: {
        title: 'dict-dropdown-menu',
        hidden: false,
      },
    },
    {
      path: '/cascader',
      name: 'DictCascaderDemo',
      component: () => import('../views/cascader/index.vue'),
      meta: {
        title: 'dict-cascader',
        hidden: false,
      },
    },
    {
      path: '/tree-select',
      name: 'DictTreeSelectDemo',
      component: () => import('../views/tree-select/index.vue'),
      meta: {
        title: 'dict-tree-select',
        hidden: false,
      },
    },
    {
      path: '/date',
      name: 'DictDateDemo',
      component: () => import('../views/date/index.vue'),
      meta: {
        title: 'dict-date',
        hidden: false,
      },
    },
    {
      path: '/time',
      name: 'DictTimeDemo',
      component: () => import('../views/time/index.vue'),
      meta: {
        title: 'dict-time',
        hidden: false,
      },
    },
    {
      path: '/datetime',
      name: 'DictDatetimeDemo',
      component: () => import('../views/datetime/index.vue'),
      meta: {
        title: 'dict-datetime',
        hidden: false,
      },
    },
    {
      path: '/date-range',
      name: 'DictDateRangeDemo',
      component: () => import('../views/date-range/index.vue'),
      meta: {
        title: 'dict-date-range',
        hidden: false,
      },
    },
    {
      path: '/time-range',
      name: 'DictTimeRangeDemo',
      component: () => import('../views/time-range/index.vue'),
      meta: {
        title: 'dict-time-range',
        hidden: false,
      },
    },
    {
      path: '/datetime-range',
      name: 'DictDatetimeRangeDemo',
      component: () => import('../views/datetime-range/index.vue'),
      meta: {
        title: 'dict-datetime-range',
        hidden: false,
      },
    },
    {
      path: '/date-picker',
      name: 'DictDatePickerDemo',
      component: () => import('../views/date-picker/index.vue'),
      meta: {
        title: 'dict-date-picker',
        hidden: false,
      },
    },
    {
      path: '/calendar',
      name: 'DictCalendarDemo',
      component: () => import('../views/calendar/index.vue'),
      meta: {
        title: 'dict-calendar',
        hidden: false,
      },
    },
    {
      path: '/functions',
      name: 'DictFunctionsDemo',
      component: () => import('../views/functions/index.vue'),
      meta: {
        title: 'dict-functions',
        hidden: false,
      },
    },
    {
      path: '/dynamic-components',
      name: 'DictDynamicComponents',
      component: () => import('../views/dynamic-components/index.vue'),
      meta: {
        title: 'dict-dynamic-components',
        hidden: false,
      },
    },
  ],
})

export default router
