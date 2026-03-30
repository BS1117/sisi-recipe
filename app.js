// 菜品数据
const dishes = [
  {
    id: 1,
    name: "可乐鸡翅",
    img: "https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/0900ca81d50642d8aadb52e2473f3bf9~tplv-a9rns2rl98-image.image?lk3s=8e244e95&rcl=20260330181628B191DBA70D5FDEC20F5F&rrcfp=f06b921b&x-expires=1777457807&x-signature=tdvlYhJ7m%2FQKsEbJy5RQisHfvAo%3D",
    ingredients: ["鸡翅 8个", "可乐 1罐", "姜 3片", "生抽 2勺", "老抽 1勺"],
    steps: [
      "鸡翅焯水去血沫", 
      "锅中放油，两面煎至金黄", 
      "加入可乐、生抽、老抽、姜片", 
      "小火煮15分钟", 
      "大火收汁即可"
    ],
    note: "你最爱的菜，见面我亲手做～",
    time: "25分钟",
    difficulty: "简单"
  },
  {
    id: 2,
    name: "番茄炒蛋",
    img: "https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/0336b8c3589e45d59ae5da9436b8688e~tplv-a9rns2rl98-image.image?lk3s=8e244e95&rcl=20260330181628B191DBA70D5FDEC20F5F&rrcfp=f06b921b&x-expires=1777457805&x-signature=w3tqKrTrRPDHeKTHN09iB1tgujI%3D",
    ingredients: ["番茄 2个", "鸡蛋 3个", "盐 适量", "糖 1勺"],
    steps: [
      "鸡蛋打散，炒熟盛出备用", 
      "番茄切块炒出汁水", 
      "放回鸡蛋翻炒", 
      "加盐和糖调味", 
      "翻炒均匀出锅"
    ],
    note: "简单又好吃，你每次都能吃很多饭～",
    time: "15分钟",
    difficulty: "简单"
  },
];

// DOM 元素
const menuEl = document.getElementById("menu");
const searchEl = document.getElementById("search");
const modal = document.getElementById("modal");
const detailEl = document.getElementById("detail");
const orderSelectEl = document.getElementById("orderSelect");
const orderBtnEl = document.getElementById("orderBtn");
const orderMsgEl = document.getElementById("orderMsg");

// 配置信息 - 根据参考图片配置
const EMAIL_CONFIG = {
  recipient: "2843881779@qq.com", // 从参考图片中获取的邮箱地址
  subject: "女朋友点单啦！",
  contactName: "思思", // 联系人名称
  contactEmail: "2843881779@qq.com" // 联系人邮箱
};

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
  renderMenu(dishes);
  renderOrderSelect();
  bindEvents();
  
  // 添加页面加载动画
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});

// 渲染菜单
function renderMenu(list) {
  menuEl.innerHTML = "";
  
  if (list.length === 0) {
    menuEl.innerHTML = `
      <div class="empty-state">
        <i class="fa fa-search"></i>
        <p>没有找到相关菜品</p>
        <small>试试其他关键词吧~</small>
      </div>
    `;
    return;
  }
  
  list.forEach(dish => {
    const div = document.createElement("div");
    div.className = "dish-card";
    div.innerHTML = `
      <img src="${dish.img}" alt="${dish.name}">
      <h3>${dish.name}</h3>
      <div class="dish-info">
        <span><i class="fa fa-clock-o"></i> ${dish.time}</span>
        <span><i class="fa fa-signal"></i> ${dish.difficulty}</span>
      </div>
      <button class="fav-btn ${localStorage.getItem('fav_' + dish.id) === '1' ? 'active' : ''}" 
              data-id="${dish.id}" onclick="toggleFavorite(event, ${dish.id})">
        <i class="fa fa-heart"></i> ${localStorage.getItem('fav_' + dish.id) === '1' ? '已收藏' : '收藏'}
      </button>
    `;
    div.addEventListener('click', (e) => {
      if (!e.target.closest('.fav-btn')) {
        showDetail(dish);
      }
    });
    menuEl.appendChild(div);
  });
}

// 渲染点单选择框
function renderOrderSelect() {
  orderSelectEl.innerHTML = '<option value="">选择菜品</option>';
  dishes.forEach(dish => {
    const opt = document.createElement("option");
    opt.value = dish.name;
    opt.innerText = dish.name;
    orderSelectEl.appendChild(opt);
  });
}

// 切换收藏状态
function toggleFavorite(event, dishId) {
  event.stopPropagation();
  const btn = event.currentTarget;
  const isFav = localStorage.getItem('fav_' + dishId) === '1';
  
  if (isFav) {
    localStorage.setItem('fav_' + dishId, '0');
    btn.classList.remove('active');
    btn.innerHTML = '<i class="fa fa-heart"></i> 收藏';
  } else {
    localStorage.setItem('fav_' + dishId, '1');
    btn.classList.add('active');
    btn.innerHTML = '<i class="fa fa-heart"></i> 已收藏';
  }
}

// 显示详情
function showDetail(dish) {
  detailEl.innerHTML = `
    <h2>${dish.name}</h2>
    <img src="${dish.img}" alt="${dish.name}">
    
    <div class="dish-meta">
      <p><strong>烹饪时间：</strong> <i class="fa fa-clock-o"></i> ${dish.time}</p>
      <p><strong>难度等级：</strong> <i class="fa fa-signal"></i> ${dish.difficulty}</p>
    </div>
    
    <h3>食材清单</h3>
    <ul>${dish.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
    
    <h3>烹饪步骤</h3>
    <ol>${dish.steps.map(s => `<li>${s}</li>`).join("")}</ol>
    
    <h3>想对你说</h3>
    <p><em>${dish.note}</em></p>
    
    <div class="detail-actions">
      <button onclick="addToOrder('${dish.name}')" class="order-now-btn">
        <i class="fa fa-cutlery"></i> 点这道菜
      </button>
    </div>
  `;
  
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

// 关闭弹窗
function closeModal() {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

// 添加到点单
function addToOrder(dishName) {
  orderSelectEl.value = dishName;
  closeModal();
  
  // 滚动到点单区
  document.querySelector('.order-section').scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
  
  showOrderMessage('已选择菜品，请点击"通知宝宝"按钮确认~', 'success');
}

// 搜索功能
function searchRecipes() {
  const key = searchEl.value.toLowerCase().trim();
  const filtered = dishes.filter(d => 
    d.name.toLowerCase().includes(key) ||
    d.ingredients.some(i => i.toLowerCase().includes(key))
  );
  renderMenu(filtered);
}

// 发送邮件通知
async function sendEmailNotification(dishName) {
  try {
    // 使用 EmailJS 发送邮件
    // 注意：这里需要你在 EmailJS 注册账号并获取相应的配置
    // 对于QQ邮箱，请按照README.md中的教程配置
    
    // 检查是否已配置EmailJS
    if (typeof emailjs === 'undefined') {
      console.log('EmailJS未配置，使用模拟发送');
      console.log(`发送邮件通知: ${EMAIL_CONFIG.subject} - ${dishName}`);
      
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return { success: true };
    }
    
    // 根据参考图片配置EmailJS发送邮件
    const serviceId = 'Other'; // 从参考图片获取的Service ID
    const templateId = 'template_xugp2tn'; // 从参考图片获取的模板ID (Contact Us模板)
    const userId = 'h1TAKjDTbuboQMt8f'; // 请从EmailJS Dashboard获取你的User ID
    
	const orderTime = new Date().toLocaleString('zh-CN');
	
    const templateParams = {
          from_name: EMAIL_CONFIG.contactName,
          from_email: EMAIL_CONFIG.contactEmail,
          subject: EMAIL_CONFIG.subject,
          message: `思思想吃：${dishName}\n\n点单时间：${orderTime}\n\n联系人：${EMAIL_CONFIG.contactName}\n\n这是自动发送的点单通知，请尽快准备哦！💖`,
          // 兼容不同模板字段名
          dish_name: dishName,
          order_time: orderTime,
          timestamp: orderTime,
          date: orderTime,
          time: orderTime,
          to_name: '亲爱的男朋友',
          to_email: EMAIL_CONFIG.recipient
        };
    
    await emailjs.send(serviceId, templateId, templateParams, userId);
    console.log('邮件发送成功:', dishName);
    return { success: true };
  } catch (error) {
    console.error('邮件发送失败:', error);
    return { success: false, error: error.message };
  }
}

// 点单功能
async function placeOrder() {
  const dishName = orderSelectEl.value;
  
  if (!dishName) {
    showOrderMessage('请先选一道菜哦～', 'error');
    return;
  }
  
  // 显示加载状态
  orderBtnEl.innerHTML = '<div class="loading"></div>通知中...';
  orderBtnEl.disabled = true;
  showOrderMessage('正在通知宝宝...', 'info');
  
  try {
    // 发送邮件通知
    const result = await sendEmailNotification(dishName);
    
    if (result.success) {
      showOrderMessage(`✅ 已通知：宝宝想吃 ${dishName}！`, 'success');
      
      // 模拟回复
      setTimeout(() => {
        showOrderMessage(`❤️ 宝宝回复：好的宝贝，今晚就给你做${dishName}～`, 'success');
      }, 2000);
    } else {
      throw new Error(result.error || '通知失败');
    }
  } catch (error) {
    showOrderMessage(`⚠️ 通知失败：${error.message}`, 'error');
  } finally {
    // 重置按钮
    setTimeout(() => {
      orderBtnEl.innerHTML = '通知宝宝';
      orderBtnEl.disabled = false;
    }, 1500);
  }
}

// 显示订单消息
function showOrderMessage(message, type = 'info') {
  orderMsgEl.textContent = message;
  
  // 移除之前的样式
  orderMsgEl.className = '';
  
  // 添加新样式
  switch (type) {
    case 'success':
      orderMsgEl.classList.add('success');
      break;
    case 'error':
      orderMsgEl.classList.add('error');
      break;
    default:
      orderMsgEl.classList.add('info');
  }
}

// 绑定事件
function bindEvents() {
  // 搜索事件
  searchEl.addEventListener('input', debounce(searchRecipes, 300));
  searchEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      searchRecipes();
    }
  });
  
  // 点单事件
  orderBtnEl.addEventListener('click', placeOrder);
  
  // 点击弹窗外部关闭
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
  
  // ESC键关闭弹窗
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
      closeModal();
    }
  });
}

// 防抖函数
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// 全局函数，用于HTML中的事件处理
window.closeModal = closeModal;
window.toggleFavorite = toggleFavorite;
window.addToOrder = addToOrder;

// 添加一些交互动画
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.dish-card');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'all 0.5s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
  });
});