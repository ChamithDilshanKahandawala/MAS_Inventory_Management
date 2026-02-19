import { View, Text, TextInput, Pressable, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { addProduct } from '../db/actions';

export default function AddProductScreen() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [buyingPrice, setBuyingPrice] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState('');

  const handleSave = async () => {
    if (!name || !sku || !buyingPrice || !sellingPrice || !quantity || !category) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    setIsSubmitting(true);
    try {
      await addProduct({
        name,
        sku,
        buyingPrice: parseFloat(buyingPrice),
        sellingPrice: parseFloat(sellingPrice),
        quantity: parseInt(quantity, 10),
        category,
      });
      router.back();
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to save product. ensure SKU is unique.');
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

      <View className="mb-4">
        <Text className="mb-2 font-medium text-gray-700">Quantity</Text>
        <TextInput 
          className="border border-gray-300 p-3 rounded-lg bg-gray-50 text-base"
          value={quantity}
          onChangeText={setQuantity}
          placeholder="0"
          keyboardType="number-pad"
        />
      </View>

      <View className="mb-6">
        <Text className="mb-2 font-medium text-gray-700">Category</Text>
        <TextInput 
          className="border border-gray-300 p-3 rounded-lg bg-gray-50 text-base"
          value={category}
          onChangeText={setCategory}
          placeholder="e.g. Engine Parts"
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
