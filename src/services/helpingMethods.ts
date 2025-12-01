import {Alert, Platform} from 'react-native';
import axios from 'axios';
import * as ImagePicker from 'expo-image-picker';
import NetInfo from '@react-native-community/netinfo';
import {BASE_URL} from '@/network/Environment';
import {PickerOptions} from '@/types/image';

export const isNetworkAvailable = async (): Promise<boolean> => {
  try {
    const response = await NetInfo.fetch();
    return response?.isConnected ?? false;
  } catch (error) {
    console.error('Network check failed:', error);
    return false;
  }
};

export const uploadImageOnS3 = async (file: any, successPath: any) => {
  let profileUri: any = file;
  const formData = new FormData();
  formData.append('file', profileUri);
  try {
    const response = await axios.post(`${BASE_URL}user/upload`, formData, {
      headers: {'Content-Type': 'multipart/form-data'},
    });
    // console.log('Image response: ', response);
    // console.log('Image uploaded successfully: ', response.data?.url);
    successPath(response.data?.url);
  } catch (error: any) {
    if (error.response) {
      console.error(
        'Server responded with status code:',
        error.response.status,
      );
      console.error('Response data:', error.response.data);
    } else if (error.request) {
      console.error('Request made but no response received:', error.request);
    } else {
      console.error('Error setting up request:', error.message);
    }
  }
};

export const truncateText = (text: string, maxLength: number = 500): string => {
  if (!text) return '';
  return text.length > maxLength
    ? text.slice(0, maxLength).trim() + '... See more'
    : text;
};

export const KeyExtractor = (_: any, index: number) => {
  return index.toString();
};

export const isIOS = Platform.OS === 'ios';

export const getSecondUserId = (chatData: any, loggedInUserId: string) => {
  if (!chatData?.participants || !Array.isArray(chatData.participants))
    return '';

  const otherUser = chatData.participants.find(
    (user: any) => user._id !== loggedInUserId,
  );

  return otherUser?._id || '';
};

export async function pickImage(
  options: PickerOptions,
): Promise<string | null> {
  const {mode, allowsEditing = true, aspect = [1, 9], quality = 0.7} = options;

  const permission =
    mode === 'camera'
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    Alert.alert(
      'Permission Denied',
      `Please allow access to your ${
        mode === 'camera' ? 'camera' : 'photo library'
      }.`,
    );
    return null;
  }

  const result =
    mode === 'camera'
      ? await ImagePicker.launchCameraAsync({
          mediaTypes: 'images',
          allowsEditing,
          aspect,
          quality,
        })
      : await ImagePicker.launchImageLibraryAsync({
          mediaTypes: 'images',
          allowsEditing,
          aspect,
          quality,
        });

  if (!result.canceled) {
    return result.assets?.[0]?.uri ?? null;
  }

  return null;
}

interface DropdownOption {
  label: string;
  value: string;
}

export function formatDropdownData(data: string[]): DropdownOption[] {
  if (!Array.isArray(data)) {
    console.error('Input data is not an array:', data);
    return [];
  }
  if (data.length === 0) {
    console.warn('Input data array is empty.');
    return [];
  }
  return data.map(name => ({
    label: name,
    value: name.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
  }));
}
