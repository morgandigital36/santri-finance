export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

export const formatDateTime = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const getMonthYear = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric',
  }).format(date);
};

export const isToday = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  return date.toDateString() === today.toDateString();
};

export const groupByDate = (items) => {
  const grouped = {};
  items.forEach(item => {
    const date = new Date(item.date || item.createdAt).toDateString();
    if (!grouped[date]) {
      grouped[date] = [];
    }
    grouped[date].push(item);
  });
  return grouped;
};

export const groupByMonth = (items) => {
  const grouped = {};
  items.forEach(item => {
    const date = new Date(item.date || item.createdAt);
    const monthYear = `${date.getMonth() + 1}-${date.getFullYear()}`;
    if (!grouped[monthYear]) {
      grouped[monthYear] = [];
    }
    grouped[monthYear].push(item);
  });
  return grouped;
};

export const getMonthName = (monthIndex) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return months[monthIndex];
};

export const getLast6Months = () => {
  const months = [];
  const today = new Date();
  
  for (let i = 5; i >= 0; i--) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
    months.push({
      month: date.getMonth(),
      year: date.getFullYear(),
      key: `${date.getMonth() + 1}-${date.getFullYear()}`,
      label: `${getMonthName(date.getMonth())} ${date.getFullYear()}`,
    });
  }
  
  return months;
};

export const calculateMonthlyTotals = (items, months) => {
  const totals = {};
  
  months.forEach(month => {
    totals[month.key] = 0;
  });
  
  items.forEach(item => {
    const date = new Date(item.date || item.createdAt);
    const key = `${date.getMonth() + 1}-${date.getFullYear()}`;
    if (totals[key] !== undefined) {
      totals[key] += parseFloat(item.amount);
    }
  });
  
  return totals;
};

export const calculateTrend = (currentMonth, previousMonth) => {
  if (previousMonth === 0) {
    return currentMonth > 0 ? 100 : 0;
  }
  return ((currentMonth - previousMonth) / previousMonth) * 100;
};
