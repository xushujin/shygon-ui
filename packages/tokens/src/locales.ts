export interface ShygonLocale {
  name: 'zh-CN' | 'en-US'
  common: {
    confirm: string
    cancel: string
    ok: string
    reset: string
    clear: string
    today: string
    now: string
    search: string
    loading: string
    emptyTitle: string
    emptyDesc: string
    noMatch: string
  }
  pagination: {
    total: (n: number) => string
    prev: string
    next: string
  }
  date: {
    weeks: string[]
    yearMonth: (year: number, month: number) => string
    placeholder: string
  }
  table: {
    emptyText: string
    selectAll: string
    selectedCount: (n: number) => string
  }
  list: {
    loadingText: string
    finishedText: string
    errorText: string
  }
}

export const zhCN: ShygonLocale = {
  name: 'zh-CN',
  common: {
    confirm: '确认',
    cancel: '取消',
    ok: '确定',
    reset: '重置',
    clear: '清除',
    today: '今天',
    now: '此刻',
    search: '搜索…',
    loading: '加载中…',
    emptyTitle: '林间静谧，暂无数据',
    emptyDesc: '尝试调整筛选条件，或点击下方按钮创建第一条记录。',
    noMatch: '无匹配选项',
  },
  pagination: {
    total: (n) => `共 ${n} 条`,
    prev: '上一页',
    next: '下一页',
  },
  date: {
    weeks: ['日', '一', '二', '三', '四', '五', '六'],
    yearMonth: (y, m) => `${y} 年 ${m} 月`,
    placeholder: '选择日期 (YYYY-MM-DD)',
  },
  table: {
    emptyText: '暂无表格数据',
    selectAll: '全选',
    selectedCount: (n) => `已选 ${n} 项`,
  },
  list: {
    loadingText: '正在加载更多…',
    finishedText: '已经到底啦',
    errorText: '加载失败，轻点重试',
  },
}

export const enUS: ShygonLocale = {
  name: 'en-US',
  common: {
    confirm: 'Confirm',
    cancel: 'Cancel',
    ok: 'OK',
    reset: 'Reset',
    clear: 'Clear',
    today: 'Today',
    now: 'Now',
    search: 'Search…',
    loading: 'Loading…',
    emptyTitle: 'No data yet',
    emptyDesc: 'Try adjusting your filters or create a new record.',
    noMatch: 'No matching options',
  },
  pagination: {
    total: (n) => `${n} items`,
    prev: 'Previous',
    next: 'Next',
  },
  date: {
    weeks: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    yearMonth: (y, m) => `${y}-${String(m).padStart(2, '0')}`,
    placeholder: 'Select date (YYYY-MM-DD)',
  },
  table: {
    emptyText: 'No records found',
    selectAll: 'Select all',
    selectedCount: (n) => `${n} selected`,
  },
  list: {
    loadingText: 'Loading more…',
    finishedText: 'No more items',
    errorText: 'Failed to load, tap to retry',
  },
}
