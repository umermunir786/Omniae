import React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import Text from '@/components/basic/Text'; // Or replace with `Text` from 'react-native'

import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, wp} from '@/services/responsive';

interface TabItem {
  label: string;
  value: string;
}

interface SimpleUnderlineTabsProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (value: string) => void;
}

const SimpleUnderlineTabs: React.FC<SimpleUnderlineTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
}) => {
  const colors = useThemeColor();
  return (
    <View style={[styles.tabContainer, {borderBottomColor: colors.border}]}>
      {tabs.map(tab => {
        const isActive = tab.value === activeTab;

        return (
          <TouchableOpacity
            key={tab.value}
            style={styles.tabButton}
            onPress={() => onTabChange(tab.value)}
            activeOpacity={0.8}>
            <Text
              size={14}
              font={isActive ? 'medium' : 'medium'}
              style={{
                color: isActive ? colors.primary : colors.gray600, // dark green vs light gray
              }}>
              {tab.label}
            </Text>
            {isActive && (
              <View
                style={[
                  styles.activeIndicator,
                  {backgroundColor: colors.primary},
                ]}
              />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default SimpleUnderlineTabs;

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
  },
  tabButton: {
    alignItems: 'center',
    paddingTop: hp(1.5),
    marginBottom: -2,
    flex: 1,
  },
  activeIndicator: {
    marginTop: hp(1),
    height: 3,
    width: '100%',

    borderRadius: 2,
  },
});
