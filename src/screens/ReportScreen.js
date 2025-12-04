import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Wallet, TrendingUp, TrendingDown, Calendar, ArrowUp, ArrowDown } from 'lucide-react-native';
import { getMonthlyAllowances, getIncomes, getExpenses } from '../utils/database';
import { formatCurrency, formatDate, isToday, getLast6Months, calculateMonthlyTotals, calculateTrend, getMonthName } from '../utils/helpers';
import AdBanner from '../components/AdBanner';

const { width } = Dimensions.get('window');

export default function ReportScreen() {
  const [summary, setSummary] = useState({
    totalAllowance: 0,
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
  });
  const [todayTransactions, setTodayTransactions] = useState({
    income: 0,
    expense: 0,
  });
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [analytics, setAnalytics] = useState({
    incomeMonthly: [],
    expenseMonthly: [],
    incomeTrend: 0,
    expenseTrend: 0,
  });

  const loadData = async () => {
    const allowances = await getMonthlyAllowances();
    const incomes = await getIncomes();
    const expenses = await getExpenses();

    const totalAllowance = allowances.reduce((sum, item) => sum + parseFloat(item.amount), 0);
    const totalInc = incomes.reduce((sum, item) => sum + parseFloat(item.amount), 0);
    const totalExp = expenses.reduce((sum, item) => sum + parseFloat(item.amount), 0);

    setSummary({
      totalAllowance,
      totalIncome: totalInc,
      totalExpense: totalExp,
      balance: totalAllowance + totalInc - totalExp,
    });

    // Today's transactions
    const todayIncome = incomes
      .filter(item => isToday(item.date || item.createdAt))
      .reduce((sum, item) => sum + parseFloat(item.amount), 0);
    const todayExpense = expenses
      .filter(item => isToday(item.date || item.createdAt))
      .reduce((sum, item) => sum + parseFloat(item.amount), 0);

    setTodayTransactions({
      income: todayIncome,
      expense: todayExpense,
    });

    // Recent transactions (last 10)
    const allTransactions = [
      ...incomes.map(item => ({ ...item, type: 'income' })),
      ...expenses.map(item => ({ ...item, type: 'expense' })),
    ].sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt))
      .slice(0, 10);

    setRecentTransactions(allTransactions);

    // Calculate analytics
    const last6Months = getLast6Months();
    const incomeMonthlyTotals = calculateMonthlyTotals(incomes, last6Months);
    const expenseMonthlyTotals = calculateMonthlyTotals(expenses, last6Months);

    const incomeMonthlyData = last6Months.map(month => ({
      ...month,
      amount: incomeMonthlyTotals[month.key],
    }));

    const expenseMonthlyData = last6Months.map(month => ({
      ...month,
      amount: expenseMonthlyTotals[month.key],
    }));

    // Calculate trends (current month vs previous month)
    const currentMonthIncome = incomeMonthlyData[5]?.amount || 0;
    const previousMonthIncome = incomeMonthlyData[4]?.amount || 0;
    const incomeTrend = calculateTrend(currentMonthIncome, previousMonthIncome);

    const currentMonthExpense = expenseMonthlyData[5]?.amount || 0;
    const previousMonthExpense = expenseMonthlyData[4]?.amount || 0;
    const expenseTrend = calculateTrend(currentMonthExpense, previousMonthExpense);

    setAnalytics({
      incomeMonthly: incomeMonthlyData,
      expenseMonthly: expenseMonthlyData,
      incomeTrend,
      expenseTrend,
    });
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const renderBarChart = (data, color) => {
    const maxAmount = Math.max(...data.map(d => d.amount), 1);
    const chartWidth = width - 64;
    const barWidth = (chartWidth / data.length) - 8;

    return (
      <View style={styles.chartContainer}>
        <View style={styles.barsContainer}>
          {data.map((item, index) => {
            const barHeight = (item.amount / maxAmount) * 120;
            return (
              <View key={item.key} style={styles.barWrapper}>
                <View style={styles.barColumn}>
                  <Text style={styles.barAmount}>
                    {item.amount > 0 ? formatCurrency(item.amount).replace('Rp', '').trim().substring(0, 4) + 'k' : '-'}
                  </Text>
                  <View style={[styles.bar, { height: Math.max(barHeight, 2), backgroundColor: color, width: barWidth }]} />
                </View>
                <Text style={styles.barLabel}>{getMonthName(item.month)}</Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  const renderTrendIndicator = (trend, type) => {
    const isPositive = trend > 0;
    const isIncome = type === 'income';
    const showGreen = (isIncome && isPositive) || (!isIncome && !isPositive);
    
    return (
      <View style={styles.trendContainer}>
        <View style={[styles.trendBadge, { backgroundColor: showGreen ? '#DCFCE7' : '#FEE2E2' }]}>
          {isPositive ? (
            <ArrowUp color={showGreen ? '#059669' : '#DC2626'} size={16} />
          ) : (
            <ArrowDown color={showGreen ? '#059669' : '#DC2626'} size={16} />
          )}
          <Text style={[styles.trendText, { color: showGreen ? '#059669' : '#DC2626' }]}>
            {Math.abs(trend).toFixed(1)}%
          </Text>
        </View>
        <Text style={styles.trendLabel}>vs bulan lalu</Text>
      </View>
    );
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <View style={styles.balanceCard}>
        <View style={styles.balanceHeader}>
          <Wallet color="#FFFFFF" size={24} />
          <Text style={styles.balanceLabel}>Saldo Saat Ini</Text>
        </View>
        <Text style={styles.balanceAmount}>{formatCurrency(summary.balance)}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Analitik 6 Bulan Terakhir</Text>
        
        <View style={styles.analyticsCard}>
          <View style={styles.analyticsHeader}>
            <View style={styles.analyticsHeaderLeft}>
              <TrendingUp color="#059669" size={20} />
              <Text style={styles.analyticsTitle}>Pemasukan</Text>
            </View>
            {renderTrendIndicator(analytics.incomeTrend, 'income')}
          </View>
          {renderBarChart(analytics.incomeMonthly, '#059669')}
        </View>

        <View style={styles.analyticsCard}>
          <View style={styles.analyticsHeader}>
            <View style={styles.analyticsHeaderLeft}>
              <TrendingDown color="#DC2626" size={20} />
              <Text style={styles.analyticsTitle}>Pengeluaran</Text>
            </View>
            {renderTrendIndicator(analytics.expenseTrend, 'expense')}
          </View>
          {renderBarChart(analytics.expenseMonthly, '#DC2626')}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ringkasan Hari Ini</Text>
        <View style={styles.todayCard}>
          <View style={styles.todayItem}>
            <View style={styles.todayIconContainer}>
              <TrendingUp color="#059669" size={20} />
            </View>
            <View style={styles.todayInfo}>
              <Text style={styles.todayLabel}>Pemasukan</Text>
              <Text style={styles.todayAmount}>{formatCurrency(todayTransactions.income)}</Text>
            </View>
          </View>
          <View style={styles.todayDivider} />
          <View style={styles.todayItem}>
            <View style={styles.todayIconContainer}>
              <TrendingDown color="#DC2626" size={20} />
            </View>
            <View style={styles.todayInfo}>
              <Text style={styles.todayLabel}>Pengeluaran</Text>
              <Text style={styles.todayAmount}>{formatCurrency(todayTransactions.expense)}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ringkasan Total</Text>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryIconContainer}>
              <Calendar color="#3B82F6" size={24} />
            </View>
            <Text style={styles.summaryLabel}>Uang Saku</Text>
            <Text style={styles.summaryValue}>{formatCurrency(summary.totalAllowance)}</Text>
          </View>
          <View style={styles.summaryCard}>
            <View style={styles.summaryIconContainer}>
              <TrendingUp color="#059669" size={24} />
            </View>
            <Text style={styles.summaryLabel}>Pemasukan</Text>
            <Text style={styles.summaryValue}>{formatCurrency(summary.totalIncome)}</Text>
          </View>
          <View style={styles.summaryCard}>
            <View style={styles.summaryIconContainer}>
              <TrendingDown color="#DC2626" size={24} />
            </View>
            <Text style={styles.summaryLabel}>Pengeluaran</Text>
            <Text style={styles.summaryValue}>{formatCurrency(summary.totalExpense)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Transaksi Terakhir</Text>
        {recentTransactions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Belum ada transaksi</Text>
          </View>
        ) : (
          recentTransactions.map((item) => (
            <View key={item.id} style={styles.transactionCard}>
              <View style={styles.transactionLeft}>
                <View style={[
                  styles.transactionIcon,
                  { backgroundColor: item.type === 'income' ? '#DCFCE7' : '#FEE2E2' }
                ]}>
                  {item.type === 'income' ? (
                    <TrendingUp color="#059669" size={20} />
                  ) : (
                    <TrendingDown color="#DC2626" size={20} />
                  )}
                </View>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionDescription}>{item.description}</Text>
                  <Text style={styles.transactionDate}>
                    {formatDate(item.date || item.createdAt)}
                  </Text>
                </View>
              </View>
              <Text style={[
                styles.transactionAmount,
                { color: item.type === 'income' ? '#059669' : '#DC2626' }
              ]}>
                {item.type === 'income' ? '+' : '-'}{formatCurrency(item.amount)}
              </Text>
            </View>
          ))
        )}
      </View>
      </ScrollView>
      <AdBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  scrollContent: {
    paddingBottom: 8,
  },
  balanceCard: {
    backgroundColor: '#059669',
    margin: 16,
    padding: 20,
    borderRadius: 16,
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  balanceLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    marginLeft: 8,
    opacity: 0.9,
  },
  balanceAmount: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '700',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  todayCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
  },
  todayItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  todayIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  todayInfo: {
    flex: 1,
  },
  todayLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  todayAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  todayDivider: {
    width: 1,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 12,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    minWidth: '30%',
    alignItems: 'center',
  },
  summaryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
  },
  transactionCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '700',
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  analyticsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  analyticsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  analyticsHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  analyticsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  trendContainer: {
    alignItems: 'flex-end',
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  trendText: {
    fontSize: 14,
    fontWeight: '600',
  },
  trendLabel: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 2,
  },
  chartContainer: {
    marginTop: 8,
  },
  barsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
    paddingHorizontal: 4,
  },
  barWrapper: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  barColumn: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 140,
    gap: 4,
  },
  bar: {
    borderRadius: 4,
    minHeight: 2,
  },
  barAmount: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '500',
  },
  barLabel: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 4,
  },
});
