import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import CustomCard from '@/components/complex/CustomCard';
import {appIcons, appImages} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';

const item = {
  title: 'Desert Safari – Dubai',
  subTitle: 'Experience the gPasten dunes with dune ba...',
  price: '$47 night/ person',
  icon: appImages.boating,
  onPress: () => {},
};

const electronics = {
  title: 'Power Plug Adapter',
  subTitle: 'X3',
  price: '$149',
  icon: appImages.electronics,
  onPress: () => {},
};

const priceDetails = [
  {title: 'Base Fare', price: '$150'},
  {title: 'Discount', price: '$50'},
  {title: 'Taxes', price: '$60'},
  {title: 'Service Fee', price: '$100'},
  {title: 'Total', price: '$360'},
];

const Cart = () => {
  const colors = useThemeColor();
  const globalStylesTheme = getThemedGlobalStyles(colors);
  const {bottom} = useSafeAreaInsets();
  const [activityCount, setActivityCount] = React.useState(1);
  const [simCount, setSimCount] = React.useState(1);
  const [electronicsCount, setElectronicsCount] = React.useState(1);

  // Activity counter functions
  const incrementActivity = () => setActivityCount(prev => prev + 1);
  const decrementActivity = () =>
    setActivityCount(prev => Math.max(0, prev - 1));

  // SIM counter functions
  const incrementSim = () => setSimCount(prev => prev + 1);
  const decrementSim = () => setSimCount(prev => Math.max(0, prev - 1));

  // Electronics counter functions
  const incrementElectronics = () => setElectronicsCount(prev => prev + 1);
  const decrementElectronics = () =>
    setElectronicsCount(prev => Math.max(0, prev - 1));

  const renderCounter = (count, onIncrement, onDecrement) => (
    <View
      style={[styles.counterContainer, {backgroundColor: colors.background}]}>
      <Pressable
        disabled={count === 0}
        onPress={onDecrement}
        style={[styles.counterButton, {opacity: count === 0 ? 0.4 : 1}]}>
        <Image
          resizeMode="cover"
          source={appIcons.minus}
          style={styles.imageMinus}
        />
      </Pressable>

      <Text size={16} style={styles.countText} font="semiBold">
        {count}
      </Text>

      <Pressable onPress={onIncrement} style={styles.counterButton}>
        <Image
          resizeMode="cover"
          source={appIcons.plus}
          style={styles.imagePlus}
        />
      </Pressable>
    </View>
  );

  const renderPriceDetail = (item, index) => (
    <React.Fragment key={index}>
      <Pressable style={styles.priceRow}>
        <Text color={colors.gray600} size={16} style={styles.priceItemMargin}>
          {item.title}
        </Text>
        <Text
          font={item.title === 'Total' ? 'semiBold' : 'medium'}
          size={16}
          color={item.title === 'Total' ? colors.primary : colors.text}
          style={styles.priceItemMargin}>
          {item.price}
        </Text>
      </Pressable>
      {index !== priceDetails.length - 1 && (
        <View style={[globalStylesTheme.spacer, styles.spacerMargin]} />
      )}
    </React.Fragment>
  );

  return (
    <>
      <Wrapper
        keyboardProps={{stickyHeaderIndices: [0]}}
        containerStyle={{}}
        scrollable={true}>
        <Header canGoBack title={'My Cart'} />
        <Spacer height={20} />

        {/* Activity Card */}
        <CustomCard
          item={item}
          rightIcon={true}
          component={true}
          rightIconImage={appIcons.binFill}
          onPress={() => {}}
        />
        <Spacer height={30} />

        {/* Activity Counter */}
        {renderCounter(activityCount, incrementActivity, decrementActivity)}
        <Spacer height={15} />

        {/* SIM Card */}
        <Pressable
          onPress={() => {}}
          style={[styles.simContainer, {backgroundColor: colors.card}]}>
          <View style={globalStyles.rowBetween}>
            <View style={styles.simLeftSection}>
              <Image
                source={appIcons.flag1}
                style={styles.flagImage}
                resizeMode="cover"
              />
              <View>
                <Text size={16} font="medium">
                  {'United States'}
                </Text>
                <Text size={16} font="medium">
                  {'1 GB'}
                </Text>
              </View>
            </View>
            <View style={styles.simRightSection}>
              <TouchableOpacity onPress={() => {}}>
                <Image
                  source={appIcons.binFill}
                  resizeMode="contain"
                  style={styles.binIcon}
                />
              </TouchableOpacity>
              <Text size={16} font="medium" color={colors.primary}>
                {'Price $4.99'}
              </Text>
            </View>
          </View>
          <Spacer height={20} />
          <View style={globalStylesTheme.spacer} />
          <Spacer height={20} />
          <View style={globalStyles.rowBetween}>
            <Text size={16} font="medium">
              {'1 GB'}
            </Text>
            <Text size={14} color={colors.gray600}>
              {'Validity:  '}
              <Text size={14}>{'90 Days'}</Text>
            </Text>
          </View>
        </Pressable>
        <Spacer height={30} />

        {/* SIM Counter */}
        {renderCounter(simCount, incrementSim, decrementSim)}
        <Spacer height={20} />
        {/* Electronics Card */}
        <CustomCard
          item={electronics}
          rightIcon={true}
          rightIconImage={appIcons.binFill}
          onPress={() => {}}
        />
        <Spacer height={30} />

        {/* Electronics Counter */}
        {renderCounter(
          electronicsCount,
          incrementElectronics,
          decrementElectronics,
        )}

        <Spacer height={30} />

        {/* Price Details */}
        <View
          style={[
            styles.priceContainer,
            {backgroundColor: colors.card, borderColor: colors.border1},
          ]}>
          <Text font="semiBold" size={16}>
            Price Details
          </Text>
          <View style={styles.priceDetailsContent}>
            {priceDetails.map(renderPriceDetail)}
          </View>
        </View>
      </Wrapper>
      <View style={{backgroundColor: colors.background}}>
        <Button
          isLoading={false}
          style={{marginBottom: bottom}}
          title="Checkout"
          onPress={() => {
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/DigitalSIM/PaymentMethod',
            });
          }}
        />
      </View>
    </>
  );
};

export default Cart;

const styles = StyleSheet.create({
  // Counter Styles
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1.5),
    borderWidth: 1,
    borderColor: '#7A808C52',
    paddingVertical: wp(1.5),
    borderRadius: wp(7),
    alignSelf: 'flex-end',
    paddingHorizontal: wp(3),
  },
  counterButton: {
    // No additional styles needed, using opacity inline
  },
  countText: {
    paddingHorizontal: wp(2),
    textAlign: 'center',
    width: '12%',
  },
  imagePlus: {
    width: widthPixel(18),
    height: heightPixel(18),
  },
  imageMinus: {
    width: widthPixel(18),
    height: heightPixel(18),
    marginHorizontal: wp(0.5),
  },

  // SIM Card Styles
  simContainer: {
    borderRadius: 16,
    paddingHorizontal: widthPixel(16),
    paddingVertical: heightPixel(16),
    marginTop: heightPixel(15),
  },
  simLeftSection: {
    gap: heightPixel(20),
    flexDirection: 'row',
    alignItems: 'center',
  },
  simRightSection: {
    alignItems: 'flex-end',
  },
  flagImage: {
    width: widthPixel(32),
    height: widthPixel(32),
    borderRadius: widthPixel(32),
    overflow: 'hidden',
  },
  binIcon: {
    width: wp(5),
    height: wp(5),
  },

  // Price Details Styles
  priceContainer: {
    borderRadius: 10,
    overflow: 'hidden',
    padding: wp(4),
    marginHorizontal: wp(0.4),
    borderWidth: 1,
  },
  priceDetailsContent: {
    marginTop: heightPixel(20),
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  priceItemMargin: {
    marginTop: heightPixel(5),
  },
  spacerMargin: {
    marginVertical: heightPixel(20),
  },
});
