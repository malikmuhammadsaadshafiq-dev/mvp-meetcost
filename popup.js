let items = JSON.parse(localStorage.getItem('items') || `[\n  {\n    "id": 1705312800000,\n    "title": "Q1 Roadmap Planning",\n    "attendees": [\n      {"name": "Sarah Chen", "salary": 140000, "role": "Product Manager"},\n      {"name": "Marcus Johnson", "salary": 160000, "role": "Senior Engineer"},\n      {"name": "Emily Rodriguez", "salary": 180000, "role": "Engineering Manager"}\n    ],\n    "duration": 60,\n    "status": "completed",\n    "cost": 245.83,\n    "date": "2024-01-15T09:00:00",\n    "isRunning": false,\n    "elapsedTime": 3600\n  },\n  {\n    "id": 1705399200000,\n    "title": "API Architecture Review",\n    "attendees": [\n      {"name": "David Kim", "salary": 190000, "role": "Staff Engineer"},\n      {"name": "Lisa Thompson", "salary": 120000, "role": "Designer"},\n      {"name": "James Wilson", "salary": 250000, "role": "CTO"}\n    ],\n    "duration": 45,\n    "status": "active",\n    "cost": 382.81,\n    "date": "2024-01-16T14:00:00",\n    "isRunning": true,\n    "elapsedTime": 1800,\n    "startTime": 1705420800000\n  },\n  {\n    "id": 1705485600000,\n    "title": "Customer Success Sync",\n    "attendees": [\n      {"name": "Anna Martinez", "salary": 150000, "role": "DevOps"},\n      {"name": "Robert Taylor", "salary": 130000, "role": "Frontend Dev"}\n    ],\n    "duration": 30,\n    "status": "pending",\n    "cost": 0,\n    "date": "2024-01-17T10:30:00",\n    "isRunning": false,\n    "elapsedTime": 0\n  },\n  {\n    "id": 1705572000000,\n    "title": "Security Audit Review",\n    "attendees": [\n      {"name": "Sarah Chen", "salary": 140000, "role": "Product Manager"},\n      {"name": "David Kim", "salary": 190000, "role": "Staff Engineer"},\n      {"name": "Marcus Johnson", "salary": 160000, "role": "Senior Engineer"},\n      {"name": "Emily Rodriguez", "salary": 180000, "role": "Engineering Manager"}\n    ],\n    "duration": 90,\n    "status": "pending",\n    "cost": 0,\n    "date": "2024-01-18T13:00:00",\n    "isRunning": false,\n    "elapsedTime": 0\n  },\n  {\n    "id": 1705658400000,\n    "title": "Sprint Retrospective",\n    "attendees": [\n      {"name": "Lisa Thompson", "salary": 120000, "role": "Designer"},\n      {"name": "James Wilson", "salary": 250000, "role": "CTO"},\n      {"name": "Anna Martinez", "salary": 150000, "role": "DevOps"},\n      {"name": "Robert Taylor", "salary": 130000, "role": "Frontend Dev"},\n      {"name": "Marcus Johnson", "salary": 160000, "role": "Senior Engineer"}\n    ],\n    "duration": 60,\n    "status": "completed",\n    "cost": 437.50,\n    "date": "2024-01-19T15:00:00",\n    "isRunning": false,\n    "elapsedTime": 3600\n  },\n  {\n    "id": 1705744800000,\n    "title": "Quarterly Business Review",\n    "attendees": [\n      {"name": "James Wilson", "salary": 250000, "role": "CTO"},\n      {"name": "Emily Rodriguez", "salary": 180000, "role": "Engineering Manager"},\n      {"name": "David Kim", "salary": 190000, "role": "Staff Engineer"},\n      {"name": "Sarah Chen", "salary": 140000, "role": "Product Manager"},\n      {"name": "Marcus Johnson", "salary": 160000, "role": "Senior Engineer"},\n      {"name": "Lisa Thompson", "salary": 120000, "role": "Designer"}\n    ],\n    "duration": 120,\n    "status": "active",\n    "cost": 1166.67,\n    "date": "2024-01-20T09:00:00",\n    "isRunning": true,\n    "elapsedTime": 7200,\n    "startTime": 1705744800000\n  }\n]`);

function calculateCost(attendees, minutes) {
  const hourlyRates = attendees.map(a => a.salary / 2080);
  const totalHourly = hourlyRates.reduce((sum, rate) => sum + rate, 0);
  return (totalHourly * (minutes / 60)).toFixed(2);
}

function addItem(e) {
  e.preventDefault();
  
  const titleInput = document.getElementById('meeting-title');
  const dateInput = document.getElementById('meeting-date');
  const durationInput = document.getElementById('duration');
  const attendeesInput = document.getElementById('attendees');
  
  const title = titleInput.value.trim();
  const date = dateInput.value;
  const duration = parseInt(durationInput.value);
  
  const attendeesStr = attendeesInput.value.split(',');
  const attendees = attendeesStr.map(str => {
    const [name, salary] = str.trim().split(':');
    return {
      name: name.trim(),
      salary: parseInt(salary.trim()),
      role: 'Team Member'
    };
  });
  
  const newItem = {
    id: Date.now(),
    title: title,
    attendees: attendees,
    duration: duration,
    status: 'pending',
    cost: 0,
    date: date,
    isRunning: false,
    elapsedTime: 0
  };
  
  items.push(newItem);
  localStorage.setItem('items', JSON.stringify(items));
  
  titleInput.value = '';
  dateInput.value = '';
  durationInput.value = '';
  attendeesInput.value = '';
  
  renderItems();
  showFeedback('Meeting added successfully', 'success');
}

function deleteItem(id) {
  items = items.filter(item => item.id !== id);
  localStorage.setItem('items', JSON.stringify(items));
  renderItems();
  showFeedback('Meeting deleted from tracker', 'error');
}

function toggleItem(id) {
  const item = items.find(i => i.id === id);
  if (!item) return;
  
  if (item.isRunning) {
    const now = Date.now();
    const sessionTime = (now - item.startTime) / 1000;
    item.elapsedTime += sessionTime;
    item.isRunning = false;
    item.status = 'completed';
    const minutes = item.elapsedTime / 60;
    item.cost = parseFloat(calculateCost(item.attendees, minutes));
  } else {
    item.isRunning = true;
    item.startTime = Date.now();
    item.status = 'active';
  }
  
  localStorage.setItem('items', JSON.stringify(items));
  renderItems();
  showFeedback(item.isRunning ? 'Timer started - tracking costs' : 'Timer stopped - cost calculated', 'success');
}

function renderItems() {
  const container = document.getElementById('meetings-list');
  container.innerHTML = '';
  
  let totalCost = 0;
  let activeCount = 0;
  
  items.forEach(item => {
    let currentCost = item.cost;
    let displayTime = item.elapsedTime;
    
    if (item.isRunning && item.startTime) {
      const now = Date.now();
      const sessionSeconds = (now - item.startTime) / 1000;
      displayTime = item.elapsedTime + sessionSeconds;
      const minutes = displayTime / 60;
      currentCost = parseFloat(calculateCost(item.attendees, minutes));
    }
    
    if (item.status === 'completed') {
      totalCost += item.cost;
    } else if (item.isRunning) {
      totalCost += currentCost;
      activeCount++;
    }
    
    const card = document.createElement('div');
    card.className = `meeting-card ${item.status}`;
    
    const dateObj = new Date(item.date);
    const dateStr = dateObj.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    
    const hours = Math.floor(displayTime / 3600);
    const mins = Math.floor((displayTime % 3600) / 60);
    const secs = Math.floor(displayTime % 60);
    const timeStr = `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    
    card.innerHTML = `
      <div class="meeting-header">
        <div>
          <div class="meeting-title">${item.title}</div>
          <div class="meeting-date">${dateStr}</div>
        </div>
        <div class="meeting-cost">$${currentCost.toFixed(2)}</div>
      </div>
      <div class="meeting-meta">
        <span class="attendee-count">${item.attendees.length} attendees</span>
        <span class="duration">${item.duration} min planned</span>
        <span class="elapsed">⏱ ${timeStr}</span>
        <span class="status-badge ${item.status}">${item.status}</span>
      </div>
      <div class="meeting-actions">
        <button class="btn-icon toggle ${item.isRunning ? 'stop' : ''}" data-id="${item.id}">
          ${item.isRunning ? '⏹ Stop' : '▶ Start'}
        </button>
        <button class="btn-icon delete" data-id="${item.id}">🗑 Delete</button>
      </div>
    `;
    
    container.appendChild(card);
  });
  
  document.getElementById('total-cost').textContent = '$' + totalCost.toFixed(2);
  document.getElementById('active-count').textContent = activeCount;
  
  document.querySelectorAll('.btn-icon.delete').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.closest('.btn-icon').dataset.id);
      deleteItem(id);
    });
  });
  
  document.querySelectorAll('.btn-icon.toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.closest('.btn-icon').dataset.id);
      toggleItem(id);
    });
  });
}

function showFeedback(message, type) {
  const feedback = document.getElementById('feedback');
  feedback.textContent = message;
  feedback.className = `feedback ${type} show`;
  
  setTimeout(() => {
    feedback.classList.remove('show');
  }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  renderItems();
  
  document.getElementById('meeting-form').addEventListener('submit', addItem);
  
  document.getElementById('add-btn').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('meeting-form').dispatchEvent(new Event('submit'));
  });
  
  document.getElementById('clear-completed').addEventListener('click', () => {
    items = items.filter(i => i.status !== 'completed');
    localStorage.setItem('items', JSON.stringify(items));
    renderItems();
    showFeedback('Completed meetings cleared from history', 'success');
  });
  
  document.getElementById('export-data').addEventListener('click', () => {
    const dataStr = JSON.stringify(items, null, 2);
    const blob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meetcost-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showFeedback('Meeting data exported to JSON file', 'success');
  });
  
  setInterval(() => {
    if (items.some(i => i.isRunning)) {
      renderItems();
    }
  }, 1000);
});