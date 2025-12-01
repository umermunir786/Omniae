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

interface CustomCardProps {
  item: any;
  onPress: () => void;
  index?: number;
  rightIcon?: boolean;
  titleStyle?: any;
}

const CountryCard: React.FC<CustomCardProps> = ({
  item,
  rightIcon = true,
  onPress,
  index = 0,
  titleStyle,
}) => {
  const colors = useThemeColor();
  const [favourite, setFavourite] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      style={[
        globalStyles.rowBetween,
        styles.container,
        {backgroundColor: colors.background},
      ]}>
      <View style={[{gap: heightPixel(20), flexDirection: 'row'}]}>
        <Image
          source={item.icon}
          style={{
            width: wp(25),
            height: wp(25),
            borderRadius: wp(3),
            overflow: 'hidden',
          }}
          resizeMode="cover"
        />
        <View
          style={[
            {flex: 1, justifyContent: 'space-between', paddingVertical: wp(2)},
            titleStyle,
          ]}>
          <Text style={{width: wp(60)}} size={16} font="medium">
            {item.title.length > 23
              ? item.title.slice(0, 23) + '...'
              : item.title}
          </Text>
          <Text style={{width: wp(60)}} size={12} font="thin">
            {item.subTitle}
          </Text>
          {item?.location && (
            <View
              style={{flexDirection: 'row', alignItems: 'center', gap: wp(1)}}>
              <Image
                source={appIcons.pinCircle}
                style={{height: 16, width: 16}}
              />
              <Text size={10}>{item.location}</Text>
            </View>
          )}
        </View>
      </View>
      {rightIcon && (
        <TouchableOpacity
          style={{
            alignSelf: 'flex-start',
            position: 'absolute',
            right: wp(2),
            top: hp(2),
          }}
          onPress={() => {
            setFavourite(!favourite);
          }}>
          <Image
            source={favourite ? appIcons.heartShine : appIcons.heartFill}
            resizeMode="contain"
            style={{
              width: wp(5),
              height: wp(5),
            }}
          />
        </TouchableOpacity>
      )}
    </Pressable>
  );
};

export default CountryCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,

    marginTop: heightPixel(15),
  },
});
