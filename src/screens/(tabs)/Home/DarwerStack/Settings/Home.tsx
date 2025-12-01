import React, {useState} from 'react';
import {
  Image,
  ImageBackground,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  TouchableOpacity,
  View,
} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Header, Spacer, Text, Wrapper} from '@/components';
import DetailModal from '@/components/complex/auth/DetailModal';
import {appIcons, appImages} from '@/constants/assets';
import {fonts} from '@/constants/fonts';
import {useThemeColor} from '@/hooks/useThemeColor';
import {
  fontPixel,
  heightPixel,
  hp,
  widthPixel,
  wp,
} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const Settings = () => {
  const colors = useThemeColor();
  const {top} = useSafeAreaInsets();
  const styles = createStyles(colors);
  const [isNotification, setIsNotification] = useState(false);
  const [isPersonalizedExperience, setIsPersonalizedExperience] =
    useState(false);
  const [logoutModal, setLogoutModal] = useState(false);
  const [visible, setVisible] = useState(false);
  const {theme, setTheme} = useThemeStore();

  const menuItems = [
    {id: 1, title: 'Dark Theme', route: 'DarkTheme'},
    {id: 2, title: 'Notifications', route: 'Notifications'},
    {id: 3, title: 'Personalized Experience', route: 'PersonalizedExperience'},
    {id: 4, title: 'Manage Travel Partners', route: 'ManageTravelPartners'},
    {id: 5, title: 'Terms of Service', route: 'TermsOfService'},
    {id: 6, title: 'About Us', route: 'AboutUs'},
    {id: 7, title: 'Privacy Policy', route: 'PrivacyPolicy'},
    {id: 8, title: 'Refund Policy', route: 'RefundPolicy'},
    {id: 9, title: 'Insurance Policy', route: 'InsurancePolicy'},
    {id: 10, title: 'FAQ’s', route: 'FAQ'},
    {id: 11, title: 'Contact Us', route: 'ContactUs'},
    {id: 12, title: 'Feedback', route: 'Feedback'},
    {id: 13, title: 'Customer Support', route: 'CustomerSupport'},
    {id: 14, title: 'Change Password', route: 'ChangePassword'},
    {id: 15, title: 'Logout', route: 'Logout'},
    {id: 16, title: 'Delete Account', route: 'DeleteAccount'},
  ];

  const closeModal = () => setVisible(false);

  const handleDelete = () => {
    setVisible(false);
    // router.dismissTo('AuthStack/SignIn');
  };

  const handlePress = (title: string) => {
    switch (title) {
      case 'Dark Theme':
        break;
      case 'Notifications':
        break;
      case 'Personalized Experience':
        break;
      case 'Manage Travel Partners':
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/Settings/ManageTravelPartners',
        });
        break;
      case 'Terms of Service':
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/Settings/TermsOfServices',
        });
        break;
      case 'Privacy Policy':
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/Settings/PrivacyPolicy',
        });
        break;
      case 'Contact Us':
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/Settings/ContactUs',
        });
        break;
      case 'About Us':
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/Settings/AboutUs',
        });
        break;
      case 'Refund Policy':
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/Settings/RefundPolicy',
        });
        break;
      case 'Insurance Policy':
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/Settings/InsurancePolicy',
        });
        break;
      case 'FAQ’s':
        router.navigate({pathname: '/(tabs)/Home/DarwerStack/Settings/FAQ'});
        break;
      case 'Customer Support':
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/Settings/CustomerSupport',
        });
        break;
      case 'Change Password':
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/Settings/ChangePassword',
        });
        break;
      case 'Feedback':
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/Settings/Feedback',
        });
        break;
      case 'Logout':
        setLogoutModal(true);
        break;
      case 'Delete Account':
        router.navigate({
          pathname: '/(tabs)/Home/DarwerStack/Settings/DeleteAccount',
        });
        break;
      default:
        break;
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.background}}>
      <StatusBar translucent backgroundColor={'transparent'} />
      {/* Header Section */}
      <ImageBackground
        source={appIcons.settingsBackground}
        style={[styles.header, {paddingTop: top}]}>
        <Header
          canGoBack
          title="Settings"
          backIconStyle={{tintColor: colors.white}}
          titleStyle={{color: colors.white}}
          containerStyle={{
            backgroundColor: 'transparent',
            paddingHorizontal: wp(3.5),
          }}
        />

        <View style={styles.profileRow}>
          <View style={styles.profileInfo}>
            <Image style={styles.avatar} source={appImages.profile_image} />
            <View>
              <Text
                font="semiBold"
                color={colors.white}
                size={18}
                style={styles.name}>
                Sophia
              </Text>
              <Text color={colors.white} style={styles.email}>
                sophia@example.com
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() =>
              router.navigate({
                pathname: '/Home/DarwerStack/Settings/EditProfile',
              })
            }>
            <Image style={styles.pencil} source={appIcons.pencilSetting} />
          </Pressable>
        </View>
      </ImageBackground>

      <ScrollView
        contentContainerStyle={{paddingBottom: wp(20), marginTop: wp(5)}}
        showsVerticalScrollIndicator={false}>
        {menuItems.map(item => (
          <Pressable
            key={item.id}
            onPress={() => handlePress(item.title)}
            style={styles.card}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text size={16} font="medium" color={colors.gray600} style={{}}>
                {item.title}
              </Text>
            </View>
            {item?.title == 'Notifications' ? (
              <Switch
                trackColor={{false: '#D9D9D9', true: colors.primary}}
                thumbColor={colors.white}
                ios_backgroundColor={colors.background}
                onValueChange={val => setIsNotification(val)}
                value={isNotification}
              />
            ) : item?.title == 'Personalized Experience' ? (
              <Switch
                trackColor={{false: '#D9D9D9', true: colors.primary}}
                thumbColor={colors.white}
                ios_backgroundColor={colors.background}
                onValueChange={val => setIsPersonalizedExperience(val)}
                value={isPersonalizedExperience}
              />
            ) : item?.title == 'Dark Theme' ? (
              <Switch
                trackColor={{false: '#D9D9D9', true: colors.primary}}
                thumbColor={colors.white}
                ios_backgroundColor={colors.background}
                onValueChange={val => setTheme(val ? 'dark' : 'light')}
                value={theme == 'dark'}
              />
            ) : (
              <Image
                source={appIcons.chevronRightThin}
                style={styles.chevron}
              />
            )}
          </Pressable>
        ))}
      </ScrollView>

      <DetailModal
        visible={logoutModal}
        onClose={() => {}}
        title="Logout"
        description={'Are you sure you want to log out of your account?'}
        primaryButton={{
          title: 'Logout',
          onPress: () => {
            router.replace({
              pathname: '/auth/Login',
            });
          },
        }}
        secondaryButton={{
          title: 'Cancel',
          onPress: () => {
            setLogoutModal(false);
          },
        }}
      />
    </View>
  );
};

export default Settings;

const createStyles = (colors: any) =>
  StyleSheet.create({
    header: {
      height: hp(25),
      justifyContent: 'space-between',
    },

    profileRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: wp(3),
      alignItems: 'center',
      paddingBottom: wp(3),
    },
    profileInfo: {flexDirection: 'row', alignItems: 'center'},
    avatar: {
      height: wp(12),
      width: wp(12),
      borderRadius: wp(6),
      marginRight: wp(3),
    },
    pencil: {height: wp(6), width: wp(6), tintColor: colors.white},

    name: {lineHeight: 24},
    email: {},

    subscriptionCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.yellow,
      borderRadius: wp(2),
      padding: wp(3),
      marginBottom: wp(4),
    },
    subImage: {
      height: wp(14),
      width: wp(14),
      marginRight: wp(3),
      borderRadius: wp(7),
    },
    subTitle: {fontFamily: fonts.bold, marginBottom: wp(1)},
    subDesc: {
      fontFamily: fonts.regular,
      fontSize: fontPixel(12),
      color: colors.darkGray,
    },

    card: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: wp(5),
      height: wp(13),
      borderRadius: wp(2),
      marginBottom: wp(2),
    },
    cardIcon: {height: wp(5), width: wp(5), marginRight: wp(2)},
    cardText: {},
    chevron: {
      height: widthPixel(24),
      width: widthPixel(24),
      tintColor: colors.gray600,
    },
  });
