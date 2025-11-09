// KUBO 4.0 - Family Financial OS - JavaScript

// Screen Navigation
function switchScreen(screenId) {
  // Hide all screens
  const screens = document.querySelectorAll('.screen');
  screens.forEach(screen => screen.classList.remove('active'));
  
  // Show target screen
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add('active');
    
    // Scroll to top
    const mainContent = document.getElementById('mainContent');
    if (mainContent) {
      mainContent.scrollTop = 0;
    }
  }
  
  // Update bottom nav
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    if (item.getAttribute('data-screen') === screenId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

// Modal Functions
function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Close modal when clicking outside
const modals = document.querySelectorAll('.modal');
modals.forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
});

// Toast Notification
function showToast(message) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
}

// Tab Switching for Community Screen
const communityTabs = document.querySelectorAll('.tabs-community .tab-btn');
communityTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetTab = tab.getAttribute('data-tab');
    
    // Remove active from all tabs
    communityTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content-community');
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Show target tab content
    const targetContent = document.getElementById(targetTab + 'Tab');
    if (targetContent) {
      targetContent.classList.add('active');
    }
  });
});

// Tab Switching for Manage Screen
const manageTabs = document.querySelectorAll('.tabs-manage .tab-btn');
manageTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetTab = tab.getAttribute('data-tab');
    
    // Remove active from all tabs
    manageTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content-manage');
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Show target tab content
    const targetContent = document.getElementById(targetTab + 'Tab');
    if (targetContent) {
      targetContent.classList.add('active');
    }
  });
});

// Animate elements on load
document.addEventListener('DOMContentLoaded', () => {
  console.log('KUBO 4.0 - Family Financial OS initialized');
  
  // Add haptic feedback for button clicks
  const buttons = document.querySelectorAll('button, .action-btn, .goal-card, .member-card');
  buttons.forEach(button => {
    button.addEventListener('click', function() {
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 100);
    });
  });
  
  // Animate greeting on load
  const greeting = document.querySelector('.greeting');
  if (greeting) {
    greeting.style.opacity = '0';
    greeting.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      greeting.style.transition = 'all 0.5s ease';
      greeting.style.opacity = '1';
      greeting.style.transform = 'translateY(0)';
    }, 100);
  }
  
  // Stagger animation for activity feed items
  const activityItems = document.querySelectorAll('.activity-item');
  activityItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-10px)';
    setTimeout(() => {
      item.style.transition = 'all 0.4s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateX(0)';
    }, 200 + (index * 50));
  });
});

// Keyboard navigation for accessibility
document.addEventListener('keydown', (e) => {
  // ESC key closes modals
  if (e.key === 'Escape') {
    const activeModal = document.querySelector('.modal.active');
    if (activeModal) {
      activeModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
});

// Prevent double-tap zoom on iOS
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
  const now = Date.now();
  if (now - lastTouchEnd <= 300) {
    e.preventDefault();
  }
  lastTouchEnd = now;
}, false);

// Simulate real-time balance updates (demo only)
function simulateRealtimeUpdate() {
  const balanceAmount = document.querySelector('.balance-amount');
  if (balanceAmount && Math.random() > 0.98) {
    balanceAmount.style.transition = 'transform 0.3s ease';
    balanceAmount.style.transform = 'scale(1.05)';
    setTimeout(() => {
      balanceAmount.style.transform = 'scale(1)';
    }, 300);
  }
}

// Check for updates every 15 seconds (demo only)
setInterval(simulateRealtimeUpdate, 15000);

// Initialize Charts
function initializeCharts() {
  // Income vs Expenses Chart
  const incomeExpensesCtx = document.getElementById('incomeExpensesChart');
  if (incomeExpensesCtx) {
    new Chart(incomeExpensesCtx, {
      type: 'bar',
      data: {
        labels: ['Aug', 'Sep', 'Oct', 'Nov'],
        datasets: [
          {
            label: 'Income',
            data: [48000, 50000, 51000, 52000],
            backgroundColor: '#0084FF',
            borderRadius: 6
          },
          {
            label: 'Expenses',
            data: [42000, 40000, 39000, 38450],
            backgroundColor: '#FFA500',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: true,
            position: 'bottom'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return '₱' + (value / 1000) + 'k';
              }
            }
          }
        }
      }
    });
  }

  // Category Breakdown Chart
  const categoryCtx = document.getElementById('categoryChart');
  if (categoryCtx) {
    new Chart(categoryCtx, {
      type: 'doughnut',
      data: {
        labels: ['Household', 'Education', 'Bills', 'Food', 'Other'],
        datasets: [{
          data: [35, 25, 20, 15, 5],
          backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: true,
            position: 'bottom'
          }
        }
      }
    });
  }

  // GCoach Spending Chart
  const gcoachSpendingCtx = document.getElementById('gcoachSpendingChart');
  if (gcoachSpendingCtx) {
    new Chart(gcoachSpendingCtx, {
      type: 'line',
      data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{
          label: 'Weekly Spending',
          data: [9800, 9200, 8900, 9550],
          borderColor: '#0084FF',
          backgroundColor: 'rgba(0, 132, 255, 0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: '#0084FF'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: false,
            ticks: {
              callback: function(value) {
                return '₱' + (value / 1000) + 'k';
              }
            }
          }
        }
      }
    });
  }
}

// Initialize charts after modal opens
const gcoachModal = document.getElementById('gcoachModal');
if (gcoachModal) {
  const originalShowModal = window.KuboApp.showModal;
  window.KuboApp.showModal = function(modalId) {
    originalShowModal(modalId);
    if (modalId === 'gcoachModal') {
      setTimeout(initializeCharts, 100);
    }
  };
}

// Initialize charts on page load for Reports screen
document.addEventListener('DOMContentLoaded', function() {
  // Delay chart initialization slightly for better performance
  setTimeout(initializeCharts, 500);
});

// Pull-to-refresh hint (visual only)
let startY = 0;
let currentY = 0;
const mainContent = document.getElementById('mainContent');

if (mainContent) {
  mainContent.addEventListener('touchstart', (e) => {
    startY = e.touches[0].pageY;
  }, { passive: true });

  mainContent.addEventListener('touchmove', (e) => {
    currentY = e.touches[0].pageY;
    const diff = currentY - startY;
    
    // Only trigger if at top of scroll and pulling down
    if (mainContent.scrollTop === 0 && diff > 0 && diff < 100) {
      // Visual feedback could be added here
    }
  }, { passive: true });

  mainContent.addEventListener('touchend', () => {
    startY = 0;
    currentY = 0;
  }, { passive: true });
}

// Analytics tracking (demo only)
function trackEvent(category, action, label) {
  console.log('Event tracked:', { category, action, label });
}

// Track navigation
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
  item.addEventListener('click', () => {
    trackEvent('Navigation', 'Tab Click', item.getAttribute('data-screen'));
  });
});

// Track quick actions
const actionButtons = document.querySelectorAll('.action-btn');
actionButtons.forEach(button => {
  button.addEventListener('click', () => {
    const label = button.querySelector('.action-label')?.textContent || 'Unknown';
    trackEvent('Quick Actions', 'Button Click', label);
  });
});

// Track goal interactions
const goalCards = document.querySelectorAll('.goal-card');
goalCards.forEach(card => {
  card.addEventListener('click', () => {
    const goalName = card.querySelector('.goal-name')?.textContent || 'Unknown';
    trackEvent('Goals', 'Goal View', goalName);
  });
});

// Smooth scroll for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Performance monitoring
if ('PerformanceObserver' in window) {
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.entryType === 'navigation') {
        console.log('Page load time:', entry.loadEventEnd - entry.fetchStart, 'ms');
      }
    }
  });
  observer.observe({ entryTypes: ['navigation'] });
}

// Handle modal-specific interactions
function handleModalInteractions() {
  // Time filter buttons in Reports
  const timeFilterBtns = document.querySelectorAll('.time-filter-btn');
  timeFilterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      timeFilterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      showToast('Updating report for ' + this.textContent + '...');
    });
  });

  // Marketplace items
  const marketplaceItems = document.querySelectorAll('.marketplace-item');
  marketplaceItems.forEach(item => {
    item.addEventListener('click', function() {
      const label = this.querySelector('.marketplace-label').textContent;
      showToast('Opening ' + label + '...');
    });
  });

  // Course items
  const courseItems = document.querySelectorAll('.course-item');
  courseItems.forEach(item => {
    item.addEventListener('click', function() {
      const title = this.querySelector('.course-title').textContent;
      showToast('Loading ' + title + '...');
    });
  });

  // Toggle switches for auto-pay
  const toggleSwitches = document.querySelectorAll('.toggle-switch input');
  toggleSwitches.forEach(toggle => {
    toggle.addEventListener('change', function() {
      const billName = this.closest('.autopay-item').querySelector('.autopay-name').textContent;
      if (this.checked) {
        showToast('Auto-pay enabled for ' + billName);
      } else {
        showToast('Auto-pay disabled for ' + billName);
      }
    });
  });
}

// Call interaction handlers after DOM loads
document.addEventListener('DOMContentLoaded', handleModalInteractions);

// Export functions for global use
window.KuboApp = {
  switchScreen,
  showModal,
  closeModal,
  showToast,
  trackEvent,
  initializeCharts
};