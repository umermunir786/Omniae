import React from 'react';
import {StyleSheet, View} from 'react-native';
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';

const ProgressBar = ({
  progress = 0,
  total = 1,
}: {
  progress: number;
  total: number;
}) => {
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const progressPercentage = (progress / total) * 100;
  return (
    <View style={styles.progressBar}>
      <View style={[styles.progress, {width: `${progressPercentage}%`}]} />
    </View>
  );
};

export default ProgressBar;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    progressBar: {
      height: 5,
      width: '95%',
      alignSelf: 'center',
      backgroundColor: colors.gray300,
      borderRadius: 5,
      overflow: 'hidden',
    },
    progress: {
      height: '100%',
      backgroundColor: colors.primary,
    },
  });
