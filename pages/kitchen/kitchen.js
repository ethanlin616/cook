// pages/kitchen/kitchen.js
Page({
  data: {
    features: [
      {
        id: 1,
        icon: '\ue901',
        text: '菜谱收藏'
      },
      {
        id: 2,
        icon: '\ue902',
        text: '食材清单'
      },
      {
        id: 3,
        icon: '\ue903',
        text: '创建厨房'
      }
    ]
  },
  
  onLoad: function() {
    // 页面加载时执行的逻辑
    console.log('厨房页面加载');
  },
  
  // 功能项点击事件
  onFeatureClick: function(e) {
    const featureId = e.currentTarget.dataset.id;
    console.log('点击了功能:', featureId);
    
    // 根据不同的功能项执行不同的逻辑
    switch(featureId) {
      case 1:
        // 菜谱收藏功能
        wx.showToast({
          title: '菜谱收藏',
          icon: 'none',
          duration: 2000
        });
        break;
      case 2:
        // 食材清单功能
        wx.showToast({
          title: '食材清单',
          icon: 'none',
          duration: 2000
        });
        break;
      case 3:
        // 创建厨房功能
        wx.showToast({
          title: '创建厨房',
          icon: 'none',
          duration: 2000
        });
        break;
    }
  }
});