import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {router, useLocalSearchParams} from 'expo-router';
import Popover from 'react-native-popover-view';
import {Placement} from 'react-native-popover-view/dist/Types';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useDrawerStatus} from '@react-navigation/drawer';
import {
  DrawerActions,
  useIsFocused,
  useNavigation,
} from '@react-navigation/native';
import {Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {HOME_CARD_DATA} from '@/constants/constants';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';
import {useDrawerStore} from '@/store/slices/drawerSlice';

const Home = () => {
  const colors = useThemeColor();
  const navigation = useNavigation();
  const {top} = useSafeAreaInsets();
  const isFocused = useIsFocused();
  const {openDrawer} = useLocalSearchParams();
  const isDrawerOpen = useDrawerStatus() === 'open';
  const {setIsDrawerOpen} = useDrawerStore();
  const [agent, setAgent] = useState(false);
  const [showPopover, setShowPopover] = useState(false);

  useEffect(() => {
    if (isFocused && openDrawer === 'true') {
      navigation.dispatch(DrawerActions.openDrawer());
      router.setParams({openDrawer: undefined});
    }
  }, [isFocused, openDrawer]);

  useEffect(() => {
    setIsDrawerOpen(isDrawerOpen);
  }, [isDrawerOpen]);

  const handleChatNavigation = () => {
    setTimeout(() => {
      setAgent(false);
    }, 500);
    setShowPopover(false);
    router.navigate('/main/ChatBot');
  };
  const styles = createStyles(colors);
  return (
    <Wrapper containerStyle={{paddingHorizontal: 0}}>
      {/* Agent Modal */}
      <Modal
        statusBarTranslucent
        visible={agent}
        transparent
        animationType="slide">
        <Pressable style={styles.modalOverlay} onPress={() => {}}>
          <LinearGradient
            colors={['rgba(0, 0, 0, 0.2)', 'rgba(0, 0, 0, 0.8)']}
            start={{x: 0.5, y: 0}}
            end={{x: 0.5, y: 1}}
            style={StyleSheet.absoluteFill}
          />

          {/* Popover */}
          <View style={styles.popoverContainer}>
            <Popover
              placement={Placement.TOP}
              popoverStyle={{
                borderRadius: 16,
                backgroundColor: colors.pink,
                alignSelf: 'flex-end',
              }}
              backgroundStyle={{backgroundColor: 'transparent'}}
              isVisible={showPopover}
              // onRequestClose={() => {
              //   setShowPopover(false);
              //   setTimeout(() => {
              //     setAgent(false);
              //   }, 500);
              // }}
              from={
                <Pressable onPress={() => {}}>
                  <Image source={appIcons.agent} style={styles.agentIcon} />
                </Pressable>
              }>
              <Pressable
                onPress={handleChatNavigation}
                style={{
                  padding: wp(4),
                  width: widthPixel(268),
                }}>
                <Pressable
                  style={{
                    // position: 'absolute',
                    // right: wp(6),
                    // top: wp(12),
                    // zIndex: 10,
                    alignSelf: 'flex-end',
                  }}
                  onPress={() => {
                    setShowPopover(false);
                    setTimeout(() => {
                      setAgent(false);
                    }, 500);
                  }}>
                  <Image
                    source={appIcons.crossCircleOutline}
                    style={{
                      height: wp(5),
                      width: wp(5),
                      zIndex: 1,
                    }}
                  />
                </Pressable>
                <Text color={colors.black} size={18} font="semiBold">
                  Ask me anything!
                </Text>
                <Text color={'#666666'} style={{lineHeight: 21}}>
                  {"Welcome! I'm Omniae Bot - your trusted travel companion."}
                </Text>
              </Pressable>
            </Popover>
          </View>
        </Pressable>
      </Modal>

      <Header
        title="Home"
        showShadow
        containerStyle={{
          paddingHorizontal: wp(3),
          backgroundColor: colors.background,
          height: heightPixel(120 - top),
        }}
        leftComponent={
          <Pressable
            hitSlop={10}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
            <Image source={appIcons.DrawerIcon} style={styles.icon33} />
          </Pressable>
        }
        rightIcon={appIcons.NotificationIcon}
        onRightPress={() =>
          router.navigate({pathname: '/Home/CommonScreens/Notification'})
        }
        rightIconStyle={styles.icon32}
      />

      <Spacer height={15} />

      <View style={styles.flexContainer}>
        <FlatList
          data={HOME_CARD_DATA}
          scrollEnabled={false}
          renderItem={({item}) => (
            <Pressable
              onPress={item.onPress}
              style={[
                styles.cardContainer,
                {
                  backgroundColor: colors.cardBackground,
                  borderColor: `${colors.pink}`,
                  borderWidth: wp(0.2),
                  shadowColor: colors.pink,
                  borderBottomWidth: heightPixel(4.5),
                  borderRightWidth: heightPixel(6.2),
                },
              ]}>
              <View style={styles.cardTextWrapper}>
                <Text
                  style={{lineHeight: 27}}
                  color={colors.text}
                  size={18}
                  font="semiBold">
                  {item.title}
                </Text>
                <Spacer height={5} />
                <Text style={{lineHeight: 21}} color={colors.text}>
                  {item.description}
                </Text>
              </View>
              <Image
                resizeMode="contain"
                source={item.icon}
                style={item.iconStyle}
              />
            </Pressable>
          )}
          keyExtractor={KeyExtractor}
          ListFooterComponent={() => (
            <View style={styles.footerWrapper}>
              <View style={styles.botRow}>
                <LinearGradient
                  colors={['#E0C7C6', '#C9A86B', '#153E36']}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 1}}
                  style={styles.gradientBorder}>
                  <View style={styles.innerBackground}>
                    <Image
                      source={appIcons.agent}
                      resizeMode="contain"
                      style={styles.icon24x29}
                    />
                  </View>
                </LinearGradient>
                <Text
                  size={16}
                  font="semiBold"
                  color={colors.primary}
                  style={{lineHeight: 24}}>
                  Omniae Bot
                </Text>
              </View>
              <TextInput
                linear={true}
                editable={false}
                placeholder="Welcome. I'm here to assist you! Ask me anything."
                placeholderTextColor={colors.gray400}
                inputContainerStyle={{paddingHorizontal: wp(2)}}
                rightIconPress={() => {
                  setAgent(true);
                  setTimeout(() => {
                    setShowPopover(true);
                  }, 1000);
                }}
                rightIcon={appIcons.dot}
                rightIconStyle={{
                  tintColor: colors.field,
                  height: wp(0.5),
                  width: wp(0.5),
                }}
              />
            </View>
          )}
        />
      </View>
    </Wrapper>
  );
};

export default Home;

const createStyles = (colors: useThemeColor) =>
  StyleSheet.create({
    icon32: {
      width: widthPixel(35),
      height: widthPixel(35),
    },
    icon33: {
      width: widthPixel(35),
      height: widthPixel(35),
      tintColor: colors.text,
    },
    gradientBorder: {
      borderRadius: heightPixel(50),
      padding: heightPixel(1.5), // thickness of "fake border"
    },
    innerBackground: {
      backgroundColor: colors.border1,
      borderRadius: heightPixel(50),
      overflow: 'hidden', // keeps gradient clean around edges
    },

    flexContainer: {
      flex: 1,
      paddingHorizontal: wp(2),
    },
    cardContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderRadius: 16,
      padding: widthPixel(16),

      marginTop: 15,
    },
    modalOverlay: {
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'flex-start',
    },
    popoverContainer: {},
    agentIcon: {
      height: hp(55),
      width: wp(80),
    },
    cardTextWrapper: {
      width: widthPixel(228),
    },
    footerWrapper: {
      marginTop: heightPixel(30),
    },
    botRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: wp(2),
    },
    icon24x29: {
      width: widthPixel(29),
      height: widthPixel(29),
    },
  });
