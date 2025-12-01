import React from 'react';
import {Image, ImageBackground, StyleSheet, View} from 'react-native';
import {BlurView} from 'expo-blur';
import {LinearGradient} from 'expo-linear-gradient';
import {Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons, appImages} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const MyVisitedCountries = () => {
  const colors = useThemeColor();
  const {theme} = useThemeStore();
  return (
    <Wrapper
      scrollable={false}
      containerStyle={{
        paddingHorizontal: 0,
        backgroundColor: theme == 'dark' ? colors.white : colors.background,
      }}
      statusbarColor={theme == 'dark' ? colors.white : colors.background}
      keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header
        canGoBack
        title={'My Visited Countries'}
        titleStyle={{color: colors.black}}
        containerStyle={{
          // elevation: 5,
          // shadowColor: colors.black,
          // shadowOpacity: 0.5,
          // shadowRadius: 5,
          shadowOffset: {width: 0, height: 2},
          borderBottomColor: colors.black,
          borderBottomWidth: wp(0.2),
          paddingHorizontal: wp(3.5),
          backgroundColor: colors.white,
        }}
        backIconStyle={{tintColor: colors.black}}
      />

      <ImageBackground
        style={{flex: 1}}
        source={appImages.visitMap}
        resizeMode="cover">
        <View style={{}}>
          <BlurView tint="light" intensity={30} style={styles.blurContainer}>
            <LinearGradient
              colors={['rgba(153, 153, 153, 0.2)', 'rgba(158, 204, 255, 0.2)']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.gradient}>
              <Text size={20} font="medium" color={colors.black}>
                {'You’ve visited'}
              </Text>
              <View style={[globalStyles.rowCenter, {gap: wp(3)}]}>
                <Text size={18} color={colors.black}>
                  {'23 Countries'}
                </Text>
                <Image
                  source={appIcons.dot}
                  style={{width: wp(1), height: wp(1)}}
                />
                <Text size={18} color={colors.black}>
                  {'98 cities'}
                </Text>
              </View>
            </LinearGradient>
          </BlurView>
        </View>
      </ImageBackground>
    </Wrapper>
  );
};

export default MyVisitedCountries;

const styles = StyleSheet.create({
  blurContainer: {
    margin: wp(3.5),
    marginTop: wp(5),
    borderRadius: wp(3),
    overflow: 'hidden',
  },
  gradient: {
    paddingHorizontal: wp(3),
    justifyContent: 'center',
    paddingVertical: wp(2),
    gap: wp(2),
  },
});
