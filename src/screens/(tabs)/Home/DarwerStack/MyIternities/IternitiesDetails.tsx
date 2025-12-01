import React, {useState} from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {Header, Spacer, Text, Wrapper} from '@/components';
import ToggleSwitch from '@/components/basic/ToggleSwitch';
import {appIcons, appImages} from '@/constants/assets';
import {colors} from '@/constants/colors';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const itineraryData = [
  {
    date: '06 Mar, Mon',
    events: [
      {
        time: '06:25 PM',
        title: 'Fly to Fort Lauderdale (Florida, United States)',
        icon: appIcons.history1,
        isClock: true,
      },
      {
        time: '08:30 AM - 09:00 AM',
        title: 'Bakery (Optional)',
        icon: appIcons.history2,
        isClock: false,
      },
      {
        time: '11:00 AM - 11:30 AM',
        title: 'Brunch @ La Maison Rose or le conscteur',
        icon: appIcons.history3,
        desc: 'Walk to Sacré-Cœur (15min)',
        isClock: false,
      },
      {
        time: '11:30 AM - 12:30 AM',
        title: 'Explore Montmartre Neighbour',
        icon: appIcons.history4,
        isClock: false,
      },
    ],
  },
  {
    date: '06 Mar, Mon',
    events: [
      {
        time: '11:00 AM - 11:30 AM',
        title: 'Brunch @ La Maison Rose or le conscteur',
        icon: appIcons.history5,
        desc: 'Lorem ipsum dolor sit amet dummy text…',
        isClock: false,
      },
      {
        time: '11:30 AM - 12:30 AM',
        title: 'Explore Montmartre Neighbour',
        icon: appIcons.history6,
        isClock: false,
      },
    ],
  },
];

const IternitiesDetails = () => {
  const theme = useThemeColor();
  const {data} = useLocalSearchParams();
  const [isOutfitPic, setisOutfitPic] = useState<boolean>(false);
  const parsedData = JSON.parse(data);
  const {theme: darkTheme} = useThemeStore();

  const renderEvent = (event: any, index: number, total: number) => (
    <View key={index} style={styles(theme, darkTheme).eventRow}>
      <View style={styles(theme, darkTheme).timeline}>
        <View style={styles(theme, darkTheme).dot}>
          <Image source={event.icon} style={styles(theme, darkTheme).dotIcon} />
        </View>
        {index !== total - 1 && <View style={styles(theme, darkTheme).line} />}
      </View>
      <View style={styles(theme, darkTheme).eventContent}>
        <Text
          font="medium"
          size={14}
          style={styles(theme, darkTheme).eventTitle}>
          {event.title}
        </Text>

        {event.isClock ? (
          <View
            style={[globalStyles.rowCenter, {gap: 5, alignItems: 'center'}]}>
            <Image
              source={appIcons.miniClock}
              style={{
                width: heightPixel(16),
                height: heightPixel(16),
              }}
            />
            <Text
              size={12}
              color="#92979D"
              style={styles(theme, darkTheme).eventTime}>
              {event.time}
            </Text>
          </View>
        ) : (
          <Text
            size={12}
            color={theme.gray600}
            style={styles(theme, darkTheme).eventTime}>
            {event.time}
          </Text>
        )}

        {event.desc && (
          <Text size={12} style={styles(theme, darkTheme).eventDesc}>
            {event.desc}
          </Text>
        )}
      </View>
    </View>
  );

  const renderSection = ({item, index}: any) => (
    <View style={styles(theme, darkTheme).section}>
      <View style={styles(theme, darkTheme).sectionHeader}>
        <Text font="medium" size={16} style={styles(theme, darkTheme).dateText}>
          {item.date}
        </Text>
        {index === 1 ? (
          <TouchableOpacity>
            <Text size={14} style={styles(theme, darkTheme).addOutfit}>
              Add Outfit
            </Text>
          </TouchableOpacity>
        ) : (
          <ToggleSwitch
            labelOn="Hide"
            labelOff="Show"
            isOn={isOutfitPic}
            activeColor={theme.primary}
            inactiveColor={'#D9D9D9'}
            onToggle={val => setisOutfitPic(val)}
          />
        )}
      </View>
      <Spacer height={10} />
      {isOutfitPic && index === 0 && (
        <ImageBackground
          source={appImages.outfit}
          style={styles(theme, darkTheme).addOutfitIcon}>
          <Image
            source={appIcons.crossCircleOutline}
            style={styles(theme, darkTheme).crossCircleIcon}
          />
        </ImageBackground>
      )}
      {isOutfitPic && index === 0 && <Spacer height={20} />}
      {item.events.map((ev: any, idx: number) =>
        renderEvent(ev, idx, item.events.length),
      )}
    </View>
  );

  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header
        canGoBack
        title={parsedData?.title || ''}
        rightIcon={appIcons.share}
        rightIconStyle={{
          height: heightPixel(24),
          width: heightPixel(24),
          tintColor: theme.text,
        }}
        onRightPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/DarwerStack/MyIternities/ShareTips',
          });
        }}
      />
      <Spacer height={20} />
      <FlatList
        data={itineraryData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderSection}
        contentContainerStyle={{}}
      />
    </Wrapper>
  );
};

export default IternitiesDetails;

const styles = (theme: any, darkTheme: any) =>
  StyleSheet.create({
    section: {
      marginBottom: 25,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
    },
    dateText: {
      color: theme.primary,
    },
    addOutfit: {
      color: '#4A7AFF',
    },
    eventRow: {
      flexDirection: 'row',
      marginBottom: 20,
    },
    timeline: {
      alignItems: 'center',
      width: 40,
    },
    dot: {
      width: heightPixel(30),
      height: heightPixel(30),
      borderRadius: heightPixel(15),
      backgroundColor: theme.backgroundInverse,
      justifyContent: 'center',
      alignItems: 'center',
      borderColor: theme.primary,
    },
    dotIcon: {
      width: heightPixel(30),
      height: heightPixel(30),
      resizeMode: 'contain',
    },
    line: {
      flex: 1,
      borderLeftWidth: wp(0.3), // 👈 instead of borderWidth
      borderStyle: 'dashed',
      borderColor: darkTheme == 'dark' ? theme.white : theme.primary,
      marginTop: 2,
      opacity: 0.5,
    },
    eventContent: {
      flex: 1,
      paddingLeft: 10,
    },
    eventTime: {
      lineHeight: 20,
      color: theme.gray600,
    },
    eventTitle: {
      color: theme.text,
    },
    eventDesc: {
      color: theme.gray600,
      marginTop: 2,
    },
    addOutfitIcon: {
      width: wp(93),
      height: heightPixel(220),
      resizeMode: 'contain',
      alignSelf: 'center',
      borderRadius: wp(4),
      overflow: 'hidden',
    },
    crossCircleIcon: {
      width: heightPixel(30),
      height: heightPixel(30),
      resizeMode: 'contain',
      position: 'absolute',
      top: heightPixel(15),
      right: heightPixel(15),
    },
  });
