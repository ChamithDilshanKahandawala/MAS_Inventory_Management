import { View, Text, TextInput, Pressable, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import api from '../utils/api';

export default function AddProductScreen() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [buyingPrice, setBuyingPrice] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [stock, setStock] = useState('');

  const handleSave = async () => {
    if (!name || !sku || !buyingPrice || !sellingPrice || !stock) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post('/api/products', {
        name,
        sku,
        buyingPrice: parseFloat(buyingPrice),
        sellingPrice: parseFloat(sellingPrice),
        stock: parseInt(stock, 10),
      });
      router.back();
    } catch (error: any) {
      console.error(error);
      const message = error?.response?.data?.error ?? 'Failed to save product. Ensure SKU is unique.';
      Alert.alert('Error', message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white p-4" contentContainerStyle={{ paddingBottom: 40 }}>
      <Text className="text-2xl font-bold mb-6 text-gray-800">Add New Product</Text>

      <View className="mb-4">
        <Text className="mb-2 font-medium text-gray-700">Product Name</Text>
        <TextInput
          className="border border-gray-300 p-3 rounded-lg bg-gray-50 text-base"
          value={name}
          onChangeText={setName}
          placeholder="e.g. Oil Filter"
        />
      </View>

      <View className="mb-4">
        <Text className="mb-2 font-medium text-gray-700">SKU (Stock Keeping Unit)</Text>
        <TextInput
          className="border border-gray-300 p-3 rounded-lg bg-gray-50 text-base"
          value={sku}
          onChangeText={setSku}
          placeholder="e.g. FIL-001"
          autoCapitalize="characters"
        />
      </View>

      <View className="flex-row gap-4 mb-4">
        <View className="flex-1">
          <Text className="mb-2 font-medium text-gray-700">Buying Price (LKR)</Text>
          <TextInput
            className="border border-gray-300 p-3 rounded-lg bg-gray-50 text-base"
            value={buyingPrice}
            onChangeText={setBuyingPrice}
            placeholder="0.00"
            keyboardType="numeric"
          />
        </View>
        <View className="flex-1">
          <Text className="mb-2 font-medium text-gray-700">Selling Price (LKR)</Text>
          <TextInput
            className="border border-gray-300 p-3 rounded-lg bg-gray-50 text-base"
            value={sellingPrice}
            onChangeText={setSellingPrice}
            placeholder="0.00"
            keyboardType="numeric"
          />
        </View>
      </View>

      <View className="mb-6">
        <Text className="mb-2 font-medium text-gray-700">Stock Quantity</Text>
        <TextInput
          className="border border-gray-300 p-3 rounded-lg bg-gray-50 text-base"
          value={stock}
          onChangeText={setStock}
          placeholder="0"
          keyboardType="number-pad"
        />
      </View>

      <Pressable
        onPress={handleSave}
        disabled={isSubmitting}
        className={`p-4 rounded-xl items-center ${isSubmitting ? 'bg-blue-400' : 'bg-blue-600 active:bg-blue-700'}`}
      >
        {isSubmitting ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-bold text-lg">Save Product</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}
