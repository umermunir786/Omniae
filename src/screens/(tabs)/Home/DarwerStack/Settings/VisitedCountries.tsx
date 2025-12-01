import React, {useState} from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Header, Spacer, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp} from '@/services/responsive';

const VisitedCountries = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();

  return (
    <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'VisitedCountries'} />

      <Spacer height={20} />
    </Wrapper>
  );
};

export default VisitedCountries;
