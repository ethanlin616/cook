// pages/menu/menu.js
Page({
  data: {
    searchText: '',
    categories: ['全部', '荤', '素', '蛋', '汤'],
    selectedCategory: 0,
    dishes: [
      {
        id: 1,
        name: '宫保鸡丁',
        image: 'https://picsum.photos/id/1/300/200',
        category: '荤'
      },
      {
        id: 2,
        name: '麻婆豆腐',
        image: 'https://picsum.photos/id/2/300/200',
        category: '素'
      },
      {
        id: 3,
        name: '清蒸鱼',
        image: 'https://picsum.photos/id/3/300/200',
        category: '荤'
      },
      {
        id: 4,
        name: '红烧肉',
        image: 'https://picsum.photos/id/4/300/200',
        category: '荤'
      }
    ],
    filteredDishes: []
  },
  
  onLoad: function() {
    // 页面加载时执行的逻辑
    console.log('点菜页面加载');
    // 初始化显示所有菜品
    this.setData({
      filteredDishes: this.data.dishes
    });
  },
  
  // 搜索输入事件
  onSearchInput: function(e) {
    this.setData({
      searchText: e.detail.value
    });
    this.filterDishes();
  },
  
  // 分类标签点击事件
  onCategorySelect: function(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      selectedCategory: index
    });
    this.filterDishes();
  },
  
  // 筛选菜品
  filterDishes: function() {
    const { searchText, categories, selectedCategory, dishes } = this.data;
    let filtered = dishes;
    
    // 根据分类筛选
    if (selectedCategory > 0) {
      const category = categories[selectedCategory];
      filtered = filtered.filter(dish => dish.category === category);
    }
    
    // 根据搜索文本筛选
    if (searchText) {
      const text = searchText.toLowerCase();
      filtered = filtered.filter(dish => 
        dish.name.toLowerCase().includes(text)
      );
    }
    
    this.setData({
      filteredDishes: filtered
    });
  },
  
  // 添加菜品到菜单
  onAddDish: function(e) {
    const dishId = e.currentTarget.dataset.id;
    console.log('添加菜品:', dishId);
    
    // 这里可以实现添加菜品到菜单的逻辑
    wx.showToast({
      title: '已添加到菜单',
      icon: 'success',
      duration: 2000
    });
  }
});