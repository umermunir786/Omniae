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

const IternityCard: React.FC<CustomCardProps> = ({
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
      style={[styles.container, {backgroundColor: colors.card}]}>
      <Image
        source={item.icon}
        style={{
          width: wp(25),
          height: '100%',
          borderTopLeftRadius: 16,
          borderBottomLeftRadius: 16,
        }}
        resizeMode="cover"
      />
      <View
        style={[
          {flex: 1, justifyContent: 'space-between', paddingVertical: wp(4)},
          titleStyle,
        ]}>
        <Text style={{width: wp(60)}} size={16} font="medium">
          {item.title.length > 23
            ? item.title.slice(0, 23) + '...'
            : item.title}
        </Text>
        <Text style={{}} size={14} font="thin">
          Melbourne - Dubai /
          <Text style={{}} size={14} font="medium" color={colors.primary}>
            {'Birmingham Airport'}
          </Text>
        </Text>
        <Text style={{width: wp(60)}} size={12} font="thin">
          06 Mar, Mon - 05:10 pm
          <Text style={{}} size={14} font="semiBold" color={colors.primary}>
            {' $280(5 Days)'}
          </Text>
        </Text>
        {item?.location && (
          <View
            style={{flexDirection: 'row', alignItems: 'center', gap: wp(1)}}>
            <Image
              source={appIcons.planeOutline}
              style={{
                height: widthPixel(20),
                width: widthPixel(20),
                tintColor: colors.text,
              }}
            />
            <Image
              source={appIcons.villa}
              style={{
                height: widthPixel(20),
                width: widthPixel(20),
                tintColor: colors.text,
              }}
            />
          </View>
        )}
      </View>
    </Pressable>
  );
};

export default IternityCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    gap: wp(4),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: heightPixel(15),
  },
});
