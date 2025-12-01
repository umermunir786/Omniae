import React, {useEffect, useRef, useState} from 'react';
import {
  Dimensions,
  FlatList,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {Spacer, Text} from '@/components';
import {appImages} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, widthPixel, wp} from '@/services/responsive';
import {Storage} from '@/services/storage';
import {useAuthStore} from '@/store/slices/authSlice';

const ONBOARDING_DATA = [
  {
    id: 2,
    image: appImages.onBoarding2,
    text: 'Tailored to your life style',
    desc: 'Tell us your travel style and preferences. OMNIÆ learns and adapts — even to your cycle if you want.',
    welcome: false,
  },
  {
    id: 3,
    image: appImages.onBoarding3,
    text: 'Safety, in every step',
    desc: 'Enable location and notifications to get real-time safety flags, transit updates and local tips',
    welcome: false,
  },
  {
    id: 4,
    image: appImages.onBoarding4,
    text: 'Ready to explore?',
    desc: 'Travel smarter. Travel safer. Travel your way.',
    welcome: false,
  },
];

const OnBoarding = () => {
  const SCREEN_WIDTH = Dimensions.get('screen').width;
  // console.log('🚀 ~ BookingInformation ~ SCREEN_WIDTH:', SCREEN_WIDTH);

  const colors = useThemeColor();
  const styles = createStyles(colors);
  const {bottom} = useSafeAreaInsets();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const setUserData = useAuthStore(state => state.setUserData);

  useEffect(() => {
    Storage.setItem('isOnboarding', true);
  }, []);

  const handleNext = () => {
    if (currentIndex < ONBOARDING_DATA.length - 1) {
      flatListRef.current?.scrollToIndex({index: currentIndex + 1});
    } else {
      setUserData({});
      router.replace('/auth/GetStarted');
    }
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / wp(100));
    setCurrentIndex(index);
  };

  const renderSlide = ({item}: {item: (typeof ONBOARDING_DATA)[0]}) => (
    <ImageBackground
      source={item.image}
      style={styles.slide}
      resizeMode="cover">
      {/* <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.gradientOverlay}
      /> */}
      <View style={[styles.textContainer, {paddingBottom: bottom + hp(9)}]}>
        <Text
          size={40}
          color={colors.white}
          font="semiBold"
          style={styles.slideText}>
          {item.text}
        </Text>
        <Spacer height={15} />
        <Text
          size={16}
          color={colors.white}
          font="regular"
          style={styles.descText}>
          {item.desc}
        </Text>
        <Spacer height={15} />
      </View>
    </ImageBackground>
  );

  const renderDots = () => (
    <View style={globalStyles.rowCenter}>
      {ONBOARDING_DATA.map((_, index) => {
        const isActive = index === currentIndex;
        return (
          <View
            key={index}
            style={[
              isActive ? styles.activeDot : styles.dot,
              {
                backgroundColor: isActive ? colors.primary : colors.white,
              },
            ]}
          />
        );
      })}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <FlatList
        ref={flatListRef}
        data={ONBOARDING_DATA}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        renderItem={renderSlide}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />
      <View
        style={[
          globalStyles.rowBetween,
          styles.bottomControls,
          {bottom: bottom + hp(3)},
        ]}>
        {renderDots()}

        <TouchableOpacity
          style={[styles.nextButton, {backgroundColor: colors.white}]}
          onPress={handleNext}
          activeOpacity={0.7}>
          <Ionicons name="arrow-forward" size={24} color={colors.black} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnBoarding;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    slide: {
      width: wp(100),
      height: '100%',
    },
    gradientOverlay: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: hp(50),
    },
    textContainer: {
      flex: 1,
      justifyContent: 'flex-end',
      // width: widthPixel(342),
      paddingHorizontal: wp(3.5),
      alignSelf: 'center',
    },
    slideText: {
      lineHeight: 50,
      textAlign: 'left',
    },
    descText: {
      lineHeight: 24,
      textAlign: 'left',
    },
    bottomControls: {
      position: 'absolute',
      width: '75%',
      alignSelf: 'center',
    },
    nextButton: {
      width: widthPixel(42),
      height: widthPixel(42),
      borderRadius: widthPixel(21),
      justifyContent: 'center',
      alignItems: 'center',
    },
    dot: {
      width: widthPixel(8),
      height: widthPixel(8),
      marginRight: 5,
      borderRadius: widthPixel(8),
    },
    activeDot: {
      marginRight: 5,
      width: widthPixel(32),
      height: widthPixel(8),
      borderRadius: widthPixel(8),
    },
  });
