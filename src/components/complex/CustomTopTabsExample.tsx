import React, {useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {colors} from '@/constants/colors';
import {hp, wp} from '@/services/responsive';
import Text from '../basic/Text';
import Wrapper from '../basic/Wrapper';
import {CustomTopTabs, TabItem} from './CustomTopTabs';

// Example usage of CustomTopTabs component
export const CustomTopTabsExample: React.FC = () => {
  // Example 1: Basic tabs
  const [activeTab1, setActiveTab1] = useState<string | number>('all');
  const basicTabs: TabItem[] = [
    {label: 'All', value: 'all'},
    {label: 'Active', value: 'active'},
    {label: 'Completed', value: 'completed'},
    {label: 'Pending', value: 'pending'},
  ];

  // Example 2: Tabs with badges
  const [activeTab2, setActiveTab2] = useState<string | number>('inbox');
  const badgedTabs: TabItem[] = [
    {label: 'Inbox', value: 'inbox', badge: 5},
    {label: 'Sent', value: 'sent', badge: 2},
    {label: 'Draft', value: 'draft', badge: 12},
    {label: 'Spam', value: 'spam', badge: 0},
  ];

  // Example 3: Scrollable tabs with many items
  const [activeTab3, setActiveTab3] = useState<string | number>('category1');
  const scrollableTabs: TabItem[] = [
    {label: 'Electronics', value: 'category1'},
    {label: 'Fashion', value: 'category2'},
    {label: 'Home & Garden', value: 'category3'},
    {label: 'Sports', value: 'category4'},
    {label: 'Books', value: 'category5'},
    {label: 'Music', value: 'category6'},
    {label: 'Movies', value: 'category7'},
    {label: 'Games', value: 'category8'},
  ];

  // Example 4: Different variants
  const [activeTab4, setActiveTab4] = useState<string | number>('tab1');
  const variantTabs: TabItem[] = [
    {label: 'Overview', value: 'tab1'},
    {label: 'Details', value: 'tab2'},
    {label: 'Reviews', value: 'tab3'},
  ];

  // Example 5: With disabled tab
  const [activeTab5, setActiveTab5] = useState<string | number>('enabled1');
  const disabledTabs: TabItem[] = [
    {label: 'Enabled 1', value: 'enabled1'},
    {label: 'Disabled', value: 'disabled', disabled: true},
    {label: 'Enabled 2', value: 'enabled2'},
  ];

  const renderContent = (activeTab: string | number, tabs: TabItem[]) => {
    const activeTabData = tabs.find(tab => tab.value === activeTab);
    return (
      <View style={styles.contentContainer}>
        <Text style={styles.contentText}>
          Active Tab: {activeTabData?.label || 'None'}
        </Text>
        <Text style={styles.contentSubtext}>Value: {activeTab}</Text>
      </View>
    );
  };

  return (
    <Wrapper>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Example 1: Basic Default Tabs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Default Tabs</Text>
          <CustomTopTabs
            tabs={basicTabs}
            activeTab={activeTab1}
            onTabChange={value => setActiveTab1(value)}
          />
          {renderContent(activeTab1, basicTabs)}
        </View>

        {/* Example 2: Tabs with Badges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tabs with Badges</Text>
          <CustomTopTabs
            tabs={badgedTabs}
            activeTab={activeTab2}
            onTabChange={value => setActiveTab2(value)}
            showBadges={true}
            variant="elevated"
          />
          {renderContent(activeTab2, badgedTabs)}
        </View>

        {/* Example 3: Scrollable Tabs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Scrollable Tabs</Text>
          <CustomTopTabs
            tabs={scrollableTabs}
            activeTab={activeTab3}
            onTabChange={value => setActiveTab3(value)}
            scrollable={true}
            variant="minimal"
          />
          {renderContent(activeTab3, scrollableTabs)}
        </View>

        {/* Example 4: Rounded Pill Variant */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rounded Pill Variant</Text>
          <CustomTopTabs
            tabs={variantTabs}
            activeTab={activeTab4}
            onTabChange={value => setActiveTab4(value)}
            variant="rounded"
            tabBarStyle={styles.customTabBar}
          />
          {renderContent(activeTab4, variantTabs)}
        </View>

        {/* Example 5: With Disabled Tab */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>With Disabled Tab</Text>
          <CustomTopTabs
            tabs={disabledTabs}
            activeTab={activeTab5}
            onTabChange={value => setActiveTab5(value)}
            indicatorType="background"
          />
          {renderContent(activeTab5, disabledTabs)}
        </View>

        {/* Example 6: Custom Styled */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Custom Styled</Text>
          <CustomTopTabs
            tabs={basicTabs}
            activeTab={activeTab1}
            onTabChange={value => setActiveTab1(value)}
            tabBarStyle={styles.customTabBarStyle}
            activeTabStyle={styles.customActiveTabStyle}
            activeTextStyle={styles.customActiveTextStyle}
            indicatorStyle={styles.customIndicatorStyle}
            indicatorType="line"
          />
          {renderContent(activeTab1, basicTabs)}
        </View>

        {/* Example 7: Dark Theme */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dark Theme</Text>
          <View style={styles.darkContainer}>
            <CustomTopTabs
              tabs={basicTabs}
              activeTab={activeTab1}
              onTabChange={value => setActiveTab1(value)}
              theme="dark"
              variant="elevated"
            />
            {renderContent(activeTab1, basicTabs)}
          </View>
        </View>
      </ScrollView>
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
  section: {
    marginBottom: hp(4),
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.light.text,
    marginBottom: hp(2),
    paddingHorizontal: wp(4),
  },
  contentContainer: {
    padding: wp(4),
    backgroundColor: colors.light.white,
    margin: wp(4),
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  contentText: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.light.text,
    marginBottom: hp(1),
  },
  contentSubtext: {
    fontSize: 14,
    color: colors.light.gray600,
  },
  customTabBar: {
    backgroundColor: colors.light.card,
    borderRadius: 12,
    margin: wp(2),
  },
  customTabBarStyle: {
    backgroundColor: colors.light.primary,
    borderRadius: 25,
    marginHorizontal: wp(4),
    paddingVertical: hp(1),
  },
  customActiveTabStyle: {
    backgroundColor: colors.light.white,
    borderRadius: 20,
  },
  customActiveTextStyle: {
    color: colors.light.primary,
    fontWeight: '600',
  },
  customIndicatorStyle: {
    backgroundColor: colors.light.secondary,
    height: 3,
    borderRadius: 2,
  },
  darkContainer: {
    backgroundColor: colors.dark.background,
    padding: wp(4),
    marginHorizontal: wp(4),
    borderRadius: 12,
  },
});

export default CustomTopTabsExample;
