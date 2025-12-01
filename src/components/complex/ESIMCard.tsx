import React, {useMemo} from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Text from '@/components/basic/Text';
import {appIcons} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';
import Spacer from '../basic/Spacer';

interface ESIMItem {
  title: string;
  icon?: ImageSourcePropType;
  size?: string;
  status: 'Active' | 'Expired' | 'Pending';
  activationDate?: string;
  expiryDate?: string;
}

interface ESIMCardProps {
  item: ESIMItem;
  onPress: () => void;
  showStatus?: boolean;
  titleStyle?: ViewStyle;
}

const ESIMCard: React.FC<ESIMCardProps> = ({
  item,
  showStatus = true,
  onPress,
  titleStyle,
}) => {
  const colors = useThemeColor();
  const globalTheme = getThemedGlobalStyles(colors);
  const statusStyle = useMemo(() => {
    const baseStyle: ViewStyle = {
      ...styles.statusBadge,
    };
    switch (item.status) {
      case 'Active':
        baseStyle.backgroundColor = '#C5FFE499';
        break;
      case 'Expired':
        baseStyle.backgroundColor = '#FFC5C599';
        break;
      default: // Pending
        baseStyle.backgroundColor = '#FEFFC599';
        break;
    }
    return baseStyle;
  }, [item.status]);

  const statusTextColor = useMemo(() => {
    switch (item.status) {
      case 'Active':
        return '#078349';
      case 'Expired':
        return '#830707';
      default: // Pending
        return '#838107';
    }
  }, [item.status]);

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, {backgroundColor: colors.card}]}>
      <View style={styles.topSection}>
        <View style={styles.infoContainer}>
          {item?.icon && <Image source={item.icon} style={styles.icon} />}
          <View style={[styles.textContainer, titleStyle]}>
            <Text style={styles.titleText} size={16} font="medium">
              {item.title}
            </Text>

            {item?.size && (
              <Text size={16} font="medium">
                {item.size}
              </Text>
            )}
          </View>
        </View>
      </View>
      {showStatus && (
        <TouchableOpacity style={statusStyle} onPress={() => {}}>
          <Text color={statusTextColor} font="thin" size={14}>
            {item.status}
          </Text>
        </TouchableOpacity>
      )}
      <Spacer height={10} />
      <View style={globalTheme.spacer} />
      <Spacer height={15} />
      <View style={styles.bottomSection}>
        {item?.activationDate && (
          <Text font="thin">
            <Text color={colors.primary} font="medium">
              Activation Date:
            </Text>
            {' ' + item.activationDate}
          </Text>
        )}
        {item?.expiryDate && (
          <Text font="thin">
            <Text color={colors.primary} font="medium">
              Expiry Date:
            </Text>
            {' ' + item.expiryDate}
          </Text>
        )}
      </View>
      <Spacer height={5} />
    </Pressable>
  );
};

export default React.memo(ESIMCard);

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    paddingHorizontal: widthPixel(16),
    paddingVertical: heightPixel(16),
    marginTop: heightPixel(15),
  },
  topSection: {
    ...globalStyles.rowBetween,
  },
  infoContainer: {
    gap: heightPixel(20),
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: widthPixel(35),
    height: widthPixel(35),
    borderRadius: wp(17),
    overflow: 'hidden',
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  titleText: {
    width: wp(60),
  },
  statusBadge: {
    alignSelf: 'flex-start',
    position: 'absolute',
    right: wp(3.5),
    top: hp(2),
    paddingVertical: wp(1),
    paddingHorizontal: wp(5),
    borderRadius: wp(16),
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSection: {
    gap: heightPixel(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
