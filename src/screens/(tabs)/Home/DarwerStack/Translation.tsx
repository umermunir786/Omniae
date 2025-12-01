import React, {useState} from 'react';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {useLocalSearchParams} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, hp, widthPixel, wp} from '@/services/responsive';

const LANGUAGES = [
  {id: 1, label: 'English', code: 'en'},
  {id: 2, label: 'Spanish', code: 'es'},
  {id: 3, label: 'French', code: 'fr'},
  {id: 4, label: 'German', code: 'de'},
  {id: 5, label: 'Chinese', code: 'zh'},
  {id: 6, label: 'Arabic', code: 'ar'},
  {id: 7, label: 'Urdu', code: 'ur'},
];

const Translation = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();

  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [detectedLang, setDetectedLang] = useState('English');
  const [targetLang, setTargetLang] = useState('English');
  const [showDetectedDropdown, setShowDetectedDropdown] = useState(false);
  const [showTargetDropdown, setShowTargetDropdown] = useState(false);

  const handleSwapLanguages = () => {
    setDetectedLang(targetLang);
    setTargetLang(detectedLang);
  };

  return (
    <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'Translation'} />
      <Spacer height={20} />
      <View
        style={[
          globalStyles.rowBetween,
          {alignItems: 'center', gap: 10, marginHorizontal: wp(1)},
        ]}>
        <View>
          <TextInput
            placeholder="Detected Language"
            value={detectedLang}
            editable={false}
            rightIcon={
              showDetectedDropdown
                ? appIcons.chevronUpThin
                : appIcons.ChevronDownThinIcon
            }
            rightIconStyle={{tintColor: colors.text}}
            rightIconPress={() => setShowDetectedDropdown(true)}
            inputContainerStyle={{width: wp(80)}}
          />

          {showDetectedDropdown && (
            <View
              style={{
                borderRadius: 10,
                overflow: 'hidden',
                padding: wp(4),
                backgroundColor: colors.card,
                marginHorizontal: wp(0.4),
                borderWidth: 1,
                borderColor: colors.border1,
              }}>
              <View style={{}}>
                {LANGUAGES.map((item, index) => {
                  return (
                    <Pressable
                      onPress={() => {
                        setDetectedLang(item?.label);
                        setShowDetectedDropdown(false);
                      }}
                      key={index}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}>
                      <Text
                        color={colors.text}
                        size={16}
                        style={{marginTop: heightPixel(10)}}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}
          <Spacer height={10} />

          <TextInput
            placeholder="Select Language"
            value={targetLang}
            editable={false}
            rightIcon={
              showTargetDropdown
                ? appIcons.chevronUpThin
                : appIcons.ChevronDownThinIcon
            }
            rightIconStyle={{tintColor: colors.text}}
            rightIconPress={() => setShowTargetDropdown(true)}
            inputContainerStyle={{width: wp(80)}}
          />
          {showTargetDropdown && (
            <View
              style={{
                borderRadius: 10,
                overflow: 'hidden',
                padding: wp(4),
                backgroundColor: colors.card,
                marginHorizontal: wp(0.4),
                borderWidth: 1,
                borderColor: colors.border1,
              }}>
              <View style={{}}>
                {LANGUAGES.map((item, index) => {
                  return (
                    <Pressable
                      onPress={() => {
                        setTargetLang(item?.label);
                        setShowTargetDropdown(false);
                      }}
                      key={index}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}>
                      <Text
                        color={colors.text}
                        size={16}
                        style={{marginTop: heightPixel(10)}}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}
        </View>
        <TouchableOpacity onPress={handleSwapLanguages}>
          <Image
            source={appIcons.toWay}
            resizeMode="contain"
            style={{
              width: widthPixel(20),
              height: heightPixel(20),
              tintColor: colors.text,
            }}
          />
        </TouchableOpacity>
      </View>

      <Spacer height={30} />
      <TextInput
        title=""
        value={inputText}
        onChangeText={setInputText}
        placeholder="Enter Text"
        multiline
        numberOfLines={5}
        textAlignVertical="top"
        inputContainerStyle={{height: heightPixel(200)}}
        inputStyle={{height: heightPixel(200)}}
      />
      <Spacer height={10} />
      <TextInput
        title=""
        value={translatedText}
        onChangeText={setTranslatedText}
        placeholder="Translation"
        multiline
        numberOfLines={5}
        textAlignVertical="top"
        inputContainerStyle={{height: heightPixel(200), marginBottom: hp(3)}}
        inputStyle={{height: heightPixel(200)}}
      />
    </Wrapper>
  );
};

export default Translation;
