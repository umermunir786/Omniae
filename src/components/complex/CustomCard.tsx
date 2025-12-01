import React, {useState} from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Text from '@/components/basic/Text';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';
import Spacer from '../basic/Spacer';

interface CustomCardProps {
  item: any;
  onPress: () => void;
  index?: number;
  rightIcon?: boolean;
  titleStyle?: any;
  rightIconImage?: any;
  component?: boolean;
}

const CustomCard: React.FC<CustomCardProps> = ({
  item,
  rightIcon = true,
  onPress,
  index = 0,
  titleStyle,
  rightIconImage,
  component = false,
}) => {
  const colors = useThemeColor();
  const [favourite, setFavourite] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, {backgroundColor: colors.card}]}>
      <View style={[globalStyles.rowBetween]}>
        <View style={[{gap: heightPixel(20), flexDirection: 'row'}]}>
          <Image
            source={item.icon}
            style={{
              width: wp(17),
              height: wp(17),
              borderRadius: wp(3),
              overflow: 'hidden',
            }}
            resizeMode="cover"
          />
          <View
            style={[{flex: 1, justifyContent: 'space-between'}, titleStyle]}>
            <Text style={{width: wp(60)}} size={16} font="medium">
              {item.title.length > 23
                ? item.title.slice(0, 23) + '...'
                : item.title}
            </Text>
            <Text style={{width: wp(60)}} size={12} font="thin">
              {item.subTitle.length > 35
                ? item.subTitle.slice(0, 35) + '...'
                : item.subTitle}
            </Text>
            {item?.price && (
              <Text font="thin">
                <Text color={colors.primary} font="medium">
                  Price:
                </Text>

                {' ' + item.price}
              </Text>
            )}
          </View>
        </View>
      </View>
      {rightIcon && (
        <TouchableOpacity
          style={{
            alignSelf: 'flex-start',
            position: 'absolute',
            right: wp(3.5),
            top: hp(2),
          }}
          onPress={() => {
            setFavourite(!favourite);
          }}>
          <Image
            source={
              rightIconImage
                ? rightIconImage
                : favourite
                  ? appIcons.heartShine
                  : appIcons.heartFill
            }
            resizeMode="contain"
            style={{
              width: wp(5),
              height: wp(5),
            }}
          />
        </TouchableOpacity>
      )}
      {component && (
        <>
          <Spacer height={10} />
          <View style={{gap: heightPixel(2)}}>
            <Text style={{}} size={16} font="medium">
              {'Booking Dates'}
            </Text>
            <Text style={{}} size={12} font="thin" color={colors.gray600}>
              {'06 Mar, Mon'}
            </Text>
          </View>
        </>
      )}
    </Pressable>
  );
};

export default CustomCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    paddingHorizontal: widthPixel(16),
    paddingVertical: heightPixel(16),
    marginTop: heightPixel(15),
  },
});
