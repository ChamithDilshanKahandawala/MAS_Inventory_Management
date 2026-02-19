import { View, Text, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { getProducts } from '../../db/actions';
import { products } from '../../db/schema';

type Product = typeof products.$inferSelect;

export default function HomeScreen() {
  const [productList, setProductList] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getProducts();
      setProductList(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Product }) => (
    <View className="bg-white p-4 mb-3 rounded-xl shadow-sm border border-gray-100">
      <View className="flex-row justify-between items-start mb-1">
        <Text className="text-lg font-bold text-gray-800 flex-1 mr-2">{item.name}</Text>
        <View className={`px-2 py-1 rounded-md ${item.quantity < 5 ? 'bg-red-100' : 'bg-green-100'}`}>
          <Text className={`font-bold text-xs ${item.quantity < 5 ? 'text-red-700' : 'text-green-700'}`}>
            {item.quantity} in Stock
          </Text>
        </View>
      </View>
      
      <View className="flex-row justify-between items-end mt-2">
        <View>
          <Text className="text-gray-500 text-xs mb-0.5">SKU: {item.sku}</Text>
          <Text className="text-gray-500 text-xs">Category: {item.category}</Text>
        </View>
        <Text className="text-blue-900 font-bold text-lg">LKR {item.sellingPrice.toFixed(2)}</Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-gray-50 pt-10">
      <View className="px-4 pb-4 pt-2 flex-row justify-between items-center bg-white border-b border-gray-200 shadow-sm z-10">
        <Text className="text-2xl font-bold text-gray-900">Inventory</Text>
        <Pressable 
          onPress={() => router.push('/add-product')}
          className="bg-blue-600 px-5 py-2.5 rounded-full active:bg-blue-700 shadow-sm"
        >
          <Text className="text-white font-bold text-sm">+ Add Item</Text>
        </Pressable>
      </View>

      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      ) : (
        <FlatList
          data={productList}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
          ListEmptyComponent={
            <View className="items-center mt-20">
              <Text className="text-gray-400 text-lg font-medium mb-2">No products found</Text>
              <Text className="text-gray-400 text-sm text-center px-10">
                Tap the "+ Add Item" button to add your first product to the inventory.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}
