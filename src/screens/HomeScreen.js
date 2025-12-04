import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Wallet, Plus, Calendar } from 'lucide-react-native';
import { getMonthlyAllowances, getIncomes, getExpenses, addMonthlyAllowance } from '../utils/database';
import { formatCurrency, formatDate } from '../utils/helpers';
import AdBanner from '../components/AdBanner';

export default function HomeScreen() {
  const [balance, setBalance] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [monthlyAllowances, setMonthlyAllowances] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [amount, setAmount] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const loadData = async () => {
    const allowances = await getMonthlyAllowances();
    const incomes = await getIncomes();
    const expenses = await getExpenses();

    const totalAllowance = allowances.reduce((sum, item) => sum + parseFloat(item.amount), 0);
    const totalInc = incomes.reduce((sum, item) => sum + parseFloat(item.amount), 0);
    const totalExp = expenses.reduce((sum, item) => sum + parseFloat(item.amount), 0);

    setMonthlyAllowances(allowances.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    setTotalIncome(totalInc);
    setTotalExpense(totalExp);
    setBalance(totalAllowance + totalInc - totalExp);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleAddAllowance = async () => {
    if (!amount || !month || !year) {
      Alert.alert('Error', 'Mohon isi semua field');
      return;
    }

    try {
      await addMonthlyAllowance({
        amount: parseFloat(amount),
        month,
        year,
      });
      setModalVisible(false);
      setAmount('');
      setMonth('');
      setYear('');
      loadData();
      Alert.alert('Berhasil', 'Uang saku bulanan berhasil ditambahkan');
    } catch (error) {
      Alert.alert('Error', 'Gagal menambahkan uang saku');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Wallet color="#FFFFFF" size={24} />
            <Text style={styles.balanceLabel}>Saldo Saat Ini</Text>
          </View>
          <Text style={styles.balanceAmount}>{formatCurrency(balance)}</Text>
          <View style={styles.balanceDetails}>
            <View style={styles.balanceDetailItem}>
              <Text style={styles.balanceDetailLabel}>Pemasukan</Text>
              <Text style={styles.balanceDetailAmount}>{formatCurrency(totalIncome)}</Text>
            </View>
            <View style={styles.balanceDetailDivider} />
            <View style={styles.balanceDetailItem}>
              <Text style={styles.balanceDetailLabel}>Pengeluaran</Text>
              <Text style={styles.balanceDetailAmount}>{formatCurrency(totalExpense)}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Uang Saku Bulanan</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => setModalVisible(true)}
            >
              <Plus color="#FFFFFF" size={20} />
            </TouchableOpacity>
          </View>

          {monthlyAllowances.length === 0 ? (
            <View style={styles.emptyState}>
              <Calendar color="#9CA3AF" size={48} />
              <Text style={styles.emptyText}>Belum ada uang saku bulanan</Text>
            </View>
          ) : (
            monthlyAllowances.map((item) => (
              <View key={item.id} style={styles.allowanceCard}>
                <View style={styles.allowanceInfo}>
                  <Text style={styles.allowanceMonth}>{item.month} {item.year}</Text>
                  <Text style={styles.allowanceDate}>{formatDate(item.createdAt)}</Text>
                </View>
                <Text style={styles.allowanceAmount}>{formatCurrency(item.amount)}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <AdBanner />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Tambah Uang Saku Bulanan</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Jumlah (Rp)</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: 2000000"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Bulan</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: Januari"
                value={month}
                onChangeText={setMonth}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Tahun</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: 2026"
                keyboardType="numeric"
                value={year}
                onChangeText={setYear}
              />
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleAddAllowance}
              >
                <Text style={styles.saveButtonText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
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
    marginBottom: 16,
  },
  balanceDetails: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    padding: 12,
  },
  balanceDetailItem: {
    flex: 1,
  },
  balanceDetailDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 12,
  },
  balanceDetailLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    opacity: 0.8,
    marginBottom: 4,
  },
  balanceDetailAmount: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  addButton: {
    backgroundColor: '#059669',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  allowanceCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  allowanceInfo: {
    flex: 1,
  },
  allowanceMonth: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  allowanceDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  allowanceAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#059669',
  },
  emptyState: {
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 14,
    color: '#9CA3AF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F3F4F6',
  },
  cancelButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#059669',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
