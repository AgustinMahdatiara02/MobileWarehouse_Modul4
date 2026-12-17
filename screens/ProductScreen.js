
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
  TextInput,
} from 'react-native';

// DATA BARANG
const products = [
  {
    id: '1',
    code: 'BRG001',
    name: 'Laptop Lenovo',
    category: 'Elektronik',
    stock: 15,
  },
  {
    id: '2',
    code: 'BRG002',
    name: 'Keyboard Mechanical',
    category: 'Aksesoris',
    stock: 30,
  },
  {
    id: '3',
    code: 'BRG003',
    name: 'Mouse Wireless',
    category: 'Aksesoris',
    stock: 45,
  },
  {
    id: '4',
    code: 'BRG004',
    name: 'Monitor 24 Inch',
    category: 'Elektronik',
    stock: 12,
  },
  {
    id: '5',
    code: 'BRG005',
    name: 'Printer Epson',
    category: 'Elektronik',
    stock: 10,
  },
  {
    id: '6',
    code: 'BRG006',
    name: 'Kertas A4',
    category: 'ATK',
    stock: 100,
  },
  {
    id: '7',
    code: 'BRG007',
    name: 'Pulpen',
    category: 'ATK',
    stock: 150,
  },
  {
    id: '8',
    code: 'BRG008',
    name: 'Flashdisk 64GB',
    category: 'Aksesoris',
    stock: 25,
  },

  // TUGAS 1: TAMBAHAN 7 BARANG
  {
    id: '9',
    code: 'BRG009',
    name: 'Scanner Canon',
    category: 'Elektronik',
    stock: 8,
  },
  {
    id: '10',
    code: 'BRG010',
    name: 'Speaker Bluetooth',
    category: 'Elektronik',
    stock: 20,
  },
  {
    id: '11',
    code: 'BRG011',
    name: 'Webcam Logitech',
    category: 'Aksesoris',
    stock: 5,
  },
  {
    id: '12',
    code: 'BRG012',
    name: 'Headset Gaming',
    category: 'Aksesoris',
    stock: 18,
  },
  {
    id: '13',
    code: 'BRG013',
    name: 'Buku Tulis',
    category: 'ATK',
    stock: 0,
  },
  {
    id: '14',
    code: 'BRG014',
    name: 'Meja Kantor',
    category: 'Furniture',
    stock: 12,
  },
  {
    id: '15',
    code: 'BRG015',
    name: 'Kursi Kantor',
    category: 'Furniture',
    stock: 7,
  },
];

// TUGAS 2: KATEGORI
const categories = [
  'Semua',
  'Elektronik',
  'Aksesoris',
  'ATK',
  'Furniture',
];

// BONUS: FILTER STOK
const stockFilters = [
  'Semua Stok',
  'Stok Tersedia',
  'Stok Menipis',
  'Stok Habis',
];

// FUNGSI KONDISI STOK
const getStockStatus = (stock) => {
  if (stock > 10) {
    return 'Stok Tersedia';
  } else if (stock >= 1) {
    return 'Stok Menipis';
  } else {
    return 'Stok Habis';
  }
};

export default function ProductScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [stockFilter, setStockFilter] = useState('Semua Stok');

  // SEARCH + FILTER KATEGORI + FILTER STOK
  const filteredProducts = products.filter((item) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.code.toLowerCase().includes(keyword);

    const matchesCategory =
      category === 'Semua' ||
      item.category === category;

    const matchesStock =
      stockFilter === 'Semua Stok' ||
      getStockStatus(item.stock) === stockFilter;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStock
    );
  });

  // DETAIL BARANG
  const handleDetail = (item) => {
    Alert.alert(
      'Detail Barang',
      `Kode Barang : ${item.code}\n\n` +
      `Nama Barang : ${item.name}\n\n` +
      `Kategori : ${item.category}\n\n` +
      `Stok : ${item.stock}\n\n` +
      `Kondisi : ${getStockStatus(item.stock)}`
    );
  };

  // TAMPILAN BARANG
  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => handleDetail(item)}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>📦</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.code}>
          {item.code}
        </Text>

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.categoryText}>
          {item.category}
        </Text>

        <Text style={styles.stockStatus}>
          {getStockStatus(item.stock)}
        </Text>
      </View>

      <View style={styles.stockBox}>
        <Text style={styles.stockNumber}>
          {item.stock}
        </Text>

        <Text style={styles.stockText}>
          stok
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Data Barang
      </Text>

      <Text style={styles.subtitle}>
        Kelola inventori barang gudang
      </Text>

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>
          🔍
        </Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Cari kode atau nama barang..."
          placeholderTextColor="#9ca3af"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* FILTER KATEGORI */}
      <Text style={styles.filterTitle}>
        Filter Kategori
      </Text>

      <View style={styles.categoryContainer}>
        {categories.map((item) => (
          <Pressable
            key={item}
            style={[
              styles.categoryButton,
              category === item &&
                styles.categoryButtonActive,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.categoryButtonText,
                category === item &&
                  styles.categoryButtonTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* BONUS FILTER KONDISI STOK */}
      <Text style={styles.filterTitle}>
        Filter Kondisi Stok
      </Text>

      <View style={styles.stockFilterContainer}>
        {stockFilters.map((item) => (
          <Pressable
            key={item}
            style={[
              styles.stockFilterButton,
              stockFilter === item &&
                styles.stockFilterActive,
            ]}
            onPress={() => setStockFilter(item)}
          >
            <Text
              style={[
                styles.stockFilterText,
                stockFilter === item &&
                  styles.stockFilterTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* JUMLAH HASIL */}
      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>
          {filteredProducts.length} barang ditemukan
        </Text>

        {search.length > 0 && (
          <Text style={styles.searchResult}>
            Pencarian: "{search}"
          </Text>
        )}
      </View>

      {/* LIST BARANG */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>
              📦
            </Text>

            <Text style={styles.emptyTitle}>
              Barang tidak ditemukan
            </Text>

            <Text style={styles.emptyText}>
              Coba gunakan kata kunci atau
              kategori yang berbeda.
            </Text>
          </View>
        }
      />

    </View>
  );
}

// STYLE WARNA UNGU SOFT / LAVENDER
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f4fc',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#3a2a5c',
  },

  subtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 5,
    marginBottom: 18,
  },

  searchContainer: {
    height: 50,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 18,
  },

  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#3a2a5c',
  },

  filterTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#3a2a5c',
    marginBottom: 10,
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },

  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#ffffff',
  },

  categoryButtonActive: {
    backgroundColor: '#7e57c2',
  },

  categoryButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6b7280',
  },

  categoryButtonTextActive: {
    color: '#ffffff',
  },

  stockFilterContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },

  stockFilterButton: {
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: '#ffffff',
  },

  stockFilterActive: {
    backgroundColor: '#7e57c2',
  },

  stockFilterText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6b7280',
  },

  stockFilterTextActive: {
    color: '#ffffff',
  },

  resultContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  resultText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3a2a5c',
  },

  searchResult: {
    fontSize: 11,
    color: '#7e57c2',
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#efe9fa',
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    fontSize: 24,
  },

  info: {
    flex: 1,
    marginLeft: 13,
  },

  code: {
    fontSize: 10,
    fontWeight: '700',
    color: '#7e57c2',
  },

  name: {
    fontSize: 14,
    fontWeight: '800',
    color: '#3a2a5c',
    marginTop: 2,
  },

  categoryText: {
    fontSize: 11,
    color: '#6b7280',
    marginTop: 3,
  },

  stockStatus: {
    fontSize: 10,
    fontWeight: '700',
    color: '#7e57c2',
    marginTop: 4,
  },

  stockBox: {
    alignItems: 'center',
    marginLeft: 10,
  },

  stockNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#7e57c2',
  },

  stockText: {
    fontSize: 10,
    color: '#6b7280',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 30,
  },

  emptyIcon: {
    fontSize: 50,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#3a2a5c',
  },

  emptyText: {
    fontSize: 13,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 7,
  },
});
