export interface ShygonLocale {
  name: 'zh-CN' | 'zh-TW' | 'en-US' | 'ja-JP'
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

export const zhTW: ShygonLocale = {
  name: 'zh-TW',
  common: {
    confirm: '確認',
    cancel: '取消',
    ok: '確定',
    reset: '重設',
    clear: '清除',
    today: '今天',
    now: '此刻',
    search: '搜尋…',
    loading: '載入中…',
    emptyTitle: '林間靜謐，暫無資料',
    emptyDesc: '請嘗試調整篩選條件，或點擊下方按鈕建立第一筆記錄。',
    noMatch: '無相符選項',
  },
  pagination: {
    total: (n) => `共 ${n} 筆`,
    prev: '上一頁',
    next: '下一頁',
  },
  date: {
    weeks: ['日', '一', '二', '三', '四', '五', '六'],
    yearMonth: (y, m) => `${y} 年 ${m} 月`,
    placeholder: '選擇日期 (YYYY-MM-DD)',
  },
  table: {
    emptyText: '暫無表格資料',
    selectAll: '全選',
    selectedCount: (n) => `已選 ${n} 項`,
  },
  list: {
    loadingText: '正在載入更多…',
    finishedText: '已經到底了',
    errorText: '載入失敗，輕觸重試',
  },
}

export const jaJP: ShygonLocale = {
  name: 'ja-JP',
  common: {
    confirm: '確認',
    cancel: 'キャンセル',
    ok: 'OK',
    reset: 'リセット',
    clear: 'クリア',
    today: '今日',
    now: '現在',
    search: '検索…',
    loading: '読み込み中…',
    emptyTitle: 'データがありません',
    emptyDesc: '条件を変更するか、新しく項目を作成してください。',
    noMatch: '一致する項目がありません',
  },
  pagination: {
    total: (n) => `全 ${n} 件`,
    prev: '前へ',
    next: '次へ',
  },
  date: {
    weeks: ['日', '月', '火', '水', '木', '金', '土'],
    yearMonth: (y, m) => `${y}年 ${m}月`,
    placeholder: '日付を選択 (YYYY-MM-DD)',
  },
  table: {
    emptyText: '表示するデータがありません',
    selectAll: 'すべて選択',
    selectedCount: (n) => `${n} 件選択中`,
  },
  list: {
    loadingText: 'さらに読み込み中…',
    finishedText: 'すべて表示しました',
    errorText: '読み込み失敗・タップで再試行',
  },
}
