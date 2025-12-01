import React from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {appIcons} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, widthPixel} from '@/services/responsive';
import Text from '../basic/Text';

interface FlightCardProps {
  airline: string;
  airlineLogo?: any;
  flightClass: string;
  price: string;
  departureLocation: string;
  departureTime: string;
  departureDate: string;
  arrivalLocation: string;
  arrivalTime: string;
  arrivalDate: string;
  duration: string;
  flightNumber: string;
  isNonStop: boolean;
  isFavorite?: boolean;
  onFavoritePress?: () => void;
  onPress?: () => void;
  containerStyle?: any;
}

const FlightCard: React.FC<FlightCardProps> = ({
  airline,
  airlineLogo,
  flightClass,
  price,
  departureLocation,
  departureTime,
  departureDate,
  arrivalLocation,
  arrivalTime,
  arrivalDate,
  duration,
  flightNumber,
  isNonStop,
  isFavorite = false,
  onFavoritePress,
  onPress,
  containerStyle,
}) => {
  const colors = useThemeColor();
  const globalThemeStyles = getThemedGlobalStyles(colors);

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.container,
        {backgroundColor: colors.background},
        containerStyle,
      ]}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.airlineInfo}>
          {airlineLogo && (
            <Image source={airlineLogo} style={styles.airlineLogo} />
          )}
          <View>
            <Text size={16} font="semiBold" color={colors.text}>
              {airline}
            </Text>
            <Text size={16} color={colors.gray600}>
              {flightClass}
            </Text>
          </View>
        </View>

        <View style={styles.priceSection}>
          <Pressable onPress={onFavoritePress} style={styles.favoriteButton}>
            <Image
              source={isFavorite ? appIcons.heartFill : appIcons.heartShine}
              style={[
                styles.favoriteIcon,
                {tintColor: isFavorite ? colors.primary : colors.primary},
              ]}
            />
          </Pressable>
          <Text size={16} font="semiBold" color={colors.primary}>
            {price}
          </Text>
        </View>
      </View>
      <View style={globalThemeStyles.spacer} />
      {/* Flight Route Section */}
      <View style={styles.routeContainer}>
        {/* Departure */}
        <View style={styles.locationInfo}>
          <Text font="medium" color={colors.text}>
            {departureLocation}
          </Text>
          <Text
            size={16}
            font="semiBold"
            color={colors.primary}
            style={{marginVertical: heightPixel(5)}}>
            {departureTime}
          </Text>
          <Text size={14} font="medium" color={colors.gray600}>
            {departureDate}
          </Text>
        </View>

        {/* Flight Path */}
        <View style={styles.flightPath}>
          <View style={styles.routeLine}>
            {/* <View style={[styles.dot, { backgroundColor: colors.primary }]} /> */}
            <View style={[styles.line, {backgroundColor: colors.primary}]} />
            <Image
              source={appIcons.PlaneFill}
              style={[styles.planeIcon, {tintColor: colors.primary}]}
            />
            <View style={[styles.line, {backgroundColor: colors.primary}]} />
            {/* <View style={[styles.dot, { backgroundColor: colors.primary }]} /> */}
          </View>
          <Text size={12} color={colors.gray600} style={styles.durationText}>
            Duration {duration}
          </Text>
        </View>

        {/* Arrival */}
        <View style={[styles.locationInfo, styles.arrivalInfo]}>
          <Text size={14} font="medium" color={colors.text}>
            {arrivalLocation}
          </Text>
          <Text
            size={16}
            font="semiBold"
            color={colors.primary}
            style={{marginVertical: heightPixel(5)}}>
            {arrivalTime}
          </Text>
          <Text size={14} font="medium" color={colors.gray600}>
            {arrivalDate}
          </Text>
        </View>
      </View>
      <View style={globalThemeStyles.spacer} />
      {/* Flight Details Section */}
      <View style={styles.flightDetails}>
        <Text color={colors.gray600}>
          <Text font="medium" color={colors.text}>
            Flight No:{' '}
          </Text>
          {flightNumber}
        </Text>
        <Text size={14} color={isNonStop ? colors.primary : colors.primary}>
          {isNonStop ? 'Non Stop' : '1+ Stops'}
        </Text>
      </View>
    </Pressable>
  );
};

export default FlightCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: widthPixel(16),
    marginVertical: heightPixel(2),
    marginHorizontal: widthPixel(2),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: heightPixel(16),
  },
  airlineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  airlineLogo: {
    width: widthPixel(56),
    height: heightPixel(45),
    borderRadius: widthPixel(16),
    marginRight: widthPixel(12),
    resizeMode: 'contain',
  },
  priceSection: {
    alignItems: 'flex-end',
  },
  favoriteButton: {
    padding: widthPixel(4),
  },
  favoriteIcon: {
    width: widthPixel(24),
    height: widthPixel(24),
    resizeMode: 'contain',
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: heightPixel(16),
  },
  locationInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  arrivalInfo: {
    alignItems: 'flex-start',
  },
  flightPath: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: widthPixel(16),
  },
  routeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: heightPixel(4),
  },
  dot: {
    width: widthPixel(6),
    height: widthPixel(6),
    borderRadius: widthPixel(3),
  },
  line: {
    borderWidth: 0.2,
    borderStyle: 'dashed',

    flex: 1,
  },
  planeIcon: {
    width: widthPixel(24),
    height: widthPixel(24),
    resizeMode: 'contain',
    marginHorizontal: widthPixel(8),
  },
  durationText: {
    textAlign: 'center',
  },
  flightDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: heightPixel(8),
  },
});
