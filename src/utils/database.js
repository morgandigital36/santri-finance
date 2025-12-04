import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  MONTHLY_ALLOWANCE: '@monthly_allowance',
  INCOME: '@income',
  EXPENSE: '@expense',
};

export const initDatabase = async () => {
  try {
    const allowance = await AsyncStorage.getItem(KEYS.MONTHLY_ALLOWANCE);
    if (!allowance) {
      await AsyncStorage.setItem(KEYS.MONTHLY_ALLOWANCE, JSON.stringify([]));
    }
    const income = await AsyncStorage.getItem(KEYS.INCOME);
    if (!income) {
      await AsyncStorage.setItem(KEYS.INCOME, JSON.stringify([]));
    }
    const expense = await AsyncStorage.getItem(KEYS.EXPENSE);
    if (!expense) {
      await AsyncStorage.setItem(KEYS.EXPENSE, JSON.stringify([]));
    }
  } catch (error) {
    console.error('Error initializing database:', error);
  }
};

// Monthly Allowance
export const addMonthlyAllowance = async (data) => {
  try {
    const existing = await AsyncStorage.getItem(KEYS.MONTHLY_ALLOWANCE);
    const allowances = existing ? JSON.parse(existing) : [];
    const newAllowance = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date().toISOString(),
    };
    allowances.push(newAllowance);
    await AsyncStorage.setItem(KEYS.MONTHLY_ALLOWANCE, JSON.stringify(allowances));
    return newAllowance;
  } catch (error) {
    console.error('Error adding monthly allowance:', error);
    throw error;
  }
};

export const getMonthlyAllowances = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.MONTHLY_ALLOWANCE);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting monthly allowances:', error);
    return [];
  }
};

// Income
export const addIncome = async (data) => {
  try {
    const existing = await AsyncStorage.getItem(KEYS.INCOME);
    const incomes = existing ? JSON.parse(existing) : [];
    const newIncome = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date().toISOString(),
    };
    incomes.push(newIncome);
    await AsyncStorage.setItem(KEYS.INCOME, JSON.stringify(incomes));
    return newIncome;
  } catch (error) {
    console.error('Error adding income:', error);
    throw error;
  }
};

export const getIncomes = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.INCOME);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting incomes:', error);
    return [];
  }
};

// Expense
export const addExpense = async (data) => {
  try {
    const existing = await AsyncStorage.getItem(KEYS.EXPENSE);
    const expenses = existing ? JSON.parse(existing) : [];
    const newExpense = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date().toISOString(),
    };
    expenses.push(newExpense);
    await AsyncStorage.setItem(KEYS.EXPENSE, JSON.stringify(expenses));
    return newExpense;
  } catch (error) {
    console.error('Error adding expense:', error);
    throw error;
  }
};

export const getExpenses = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.EXPENSE);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting expenses:', error);
    return [];
  }
};

// Delete functions
export const deleteIncome = async (id) => {
  try {
    const existing = await AsyncStorage.getItem(KEYS.INCOME);
    const incomes = existing ? JSON.parse(existing) : [];
    const filtered = incomes.filter(item => item.id !== id);
    await AsyncStorage.setItem(KEYS.INCOME, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting income:', error);
    throw error;
  }
};

export const deleteExpense = async (id) => {
  try {
    const existing = await AsyncStorage.getItem(KEYS.EXPENSE);
    const expenses = existing ? JSON.parse(existing) : [];
    const filtered = expenses.filter(item => item.id !== id);
    await AsyncStorage.setItem(KEYS.EXPENSE, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting expense:', error);
    throw error;
  }
};
