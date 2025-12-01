import React from 'react';
import {FlatList, Image, StyleSheet, View} from 'react-native';
import {Header, Text, Wrapper} from '@/components';
import {appImages} from '@/constants/assets';
import {getThemedGlobalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {widthPixel} from '@/services/responsive';

const Notification = () => {
  const colors = useThemeColor();
  const themedGlobalStyles = getThemedGlobalStyles(colors);
  return (
    <Wrapper containerStyle={{paddingBottom: 0}} scrollable={false}>
      <Header canGoBack title="Notification" />
      <FlatList
        data={Array(10)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 50}}
        renderItem={({item}) => (
          <View style={styles.notificationItem}>
            <Image
              source={appImages.ProfilePlaceHolder}
              style={styles.profileImage}
            />
            <Text size={14} color={colors.gray600} style={styles.messageText}>
              {
                'Lorem ipsum dolor sit amet, consect adipiscing elit. Vivamus ac di.'
              }
            </Text>
            <Text size={10} color={colors.gray600}>
              {'5 min ago'}
            </Text>
          </View>
        )}
        ItemSeparatorComponent={() => (
          <View style={[styles.separator, {backgroundColor: colors.border1}]} />
        )}
      />
    </Wrapper>
  );
};

export default Notification;

const styles = StyleSheet.create({
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 15,
  },
  profileImage: {
    width: widthPixel(40),
    height: widthPixel(40),
    borderRadius: widthPixel(20),
  },
  messageText: {
    flex: 1,
    lineHeight: 22,
  },
  separator: {
    height: 1,
  },
});
