// pages/today/today.js
Page({
  data: {
    currentMonth: '2024年1月',
    weekDays: [
      {date: '30', day: '日'},
      {date: '31', day: '一'},
      {date: '1', day: '二'},
      {date: '2', day: '三'},
      {date: '3', day: '四'},
      {date: '4', day: '五', isToday: true},
      {date: '5', day: '六'}
    ],
    heatmapData: [
      // 1月
      {level: 0},
      {level: 0},
      {level: 1},
      {level: 2},
      {level: 3},
      {level: 4},
      {level: 2},
      
      {level: 1},
      {level: 2},
      {level: 3},
      {level: 4},
      {level: 3},
      {level: 2},
      {level: 1},
      
      {level: 0},
      {level: 1},
      {level: 2},
      {level: 3},
      {level: 4},
      {level: 3},
      {level: 2},
      
      // 2月
      {level: 1},
      {level: 2},
      {level: 3},
      {level: 4},
      {level: 3},
      {level: 2},
      {level: 1},
      
      {level: 0},
      {level: 1},
      {level: 2},
      {level: 3},
      {level: 4},
      {level: 3},
      {level: 2}
    ]
  },
  
  onLoad: function() {
    // 页面加载时执行的逻辑
    console.log('今日页面加载');
  },
  
  // 上个月按钮点击事件
  onPrevMonth: function() {
    // 这里可以实现切换上个月的逻辑
    console.log('切换到上个月');
  },
  
  // 下个月按钮点击事件
  onNextMonth: function() {
    // 这里可以实现切换下个月的逻辑
    console.log('切换到下个月');
  },
  
  // 角色选择事件
  onRoleSelect: function(e) {
    // 获取选择的角色类型
    const roleType = e.currentTarget.dataset.type;
    console.log('选择了角色类型:', roleType);
    
    // 切换到点菜页面
    wx.switchTab({
      url: '/pages/menu/menu'
    });
  }
});