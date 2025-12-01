import React from 'react';
import {
  FlatList,
  ListRenderItem,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Text from '@/components/basic/Text';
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

const CustomTabBar2: React.FC<SimpleUnderlineTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
}) => {
  const renderItem: ListRenderItem<TabItem> = ({item}) => {
    const isActive = item.value === activeTab;

    return (
      <TouchableOpacity
        style={styles.tabButton}
        onPress={() => onTabChange(item.value)}
        activeOpacity={0.8}>
        <Text
          size={14}
          font="medium"
          style={{
            color: isActive ? colors.primary : colors.gray600,
          }}>
          {item.label}
        </Text>
        {isActive && (
          <View
            style={[styles.activeIndicator, {backgroundColor: colors.primary}]}
          />
        )}
      </TouchableOpacity>
    );
  };
  const colors = useThemeColor();
  return (
    <View style={[styles.tabContainer, {borderBottomColor: colors.border1}]}>
      <FlatList
        data={tabs}
        renderItem={renderItem}
        keyExtractor={item => item.value}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default CustomTabBar2;

const styles = StyleSheet.create({
  tabContainer: {
    borderBottomWidth: 1,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: wp(3),
    paddingVertical: hp(1.5),
    marginBottom: -2,
  },
  activeIndicator: {
    marginTop: hp(1),
    height: 3,
    width: '100%',

    borderRadius: 2,
    position: 'absolute',
    bottom: 0,
  },
});
