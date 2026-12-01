import { tryCatch } from '@/utils/try-catch';
import * as SecureStore from 'expo-secure-store';
import { Alert } from 'react-native';

export class SecureStorageAdapter {
  static async setItem(key: string, value: string) {
    const [, error] = await tryCatch(SecureStore.setItemAsync(key, value));
    if (error) {
      Alert.alert('Error', 'Failed to save data');
    }
  }

  static async getItem(key: string) {
    const [data, error] = await tryCatch(SecureStore.getItemAsync(key));
    if (error) {
      Alert.alert('Error', 'Failed to get data');
      return null;
    }
    return data;
  }

  static async deleteItem(key: string) {
    const [, error] = await tryCatch(SecureStore.deleteItemAsync(key));
    if (error) {
      console.log(error);
      Alert.alert('Error', 'Failed to delete data');
    }
  }
}
