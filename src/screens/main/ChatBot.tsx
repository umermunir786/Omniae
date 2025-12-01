import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  Keyboard,
  Platform,
  StatusBar,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Header, Spacer, Text} from '@/components';
import {appIcons, appImages} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {fonts} from '@/constants/fonts';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {
  fontPixel,
  heightPixel,
  hp,
  widthPixel,
  wp,
} from '@/services/responsive';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const ChatBot = () => {
  const colors = useThemeColor();
  const {bottom, top} = useSafeAreaInsets();
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const flatListRef = useRef<FlatList>(null);
  const [keyboardOffset, setKeyboardOffset] = useState(0);

  const styles = useMemo(
    () => createStyles(colors, top, bottom, !!inputText.trim()),
    [colors, top, bottom, inputText],
  );

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      e => {
        setKeyboardOffset(e.endCoordinates.height);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardOffset(0);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const suggestedPrompts = [
    {
      id: 1,
      title: 'Lorem Ipsum dolor',
      subtitle:
        'Consectetur adipiscing elit. Ut sit amet suscipit nisl. Vivamus ut lorem justo.',
    },
    {
      id: 2,
      title: 'Lorem Ipsum dolor',
      subtitle:
        'Consectetur adipiscing elit. Ut sit amet suscipit nisl. Vivamus ut lorem justo.',
    },
    {
      id: 3,
      title: 'Lorem Ipsum dolor',
      subtitle:
        'Consectetur adipiscing elit. Ut sit amet suscipit nisl. Vivamus ut lorem justo.',
    },
  ];

  const sendMessage = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now(),
        text: inputText.trim(),
        isUser: true,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, newMessage]);
      setInputText('');

      setTimeout(() => {
        flatListRef.current?.scrollToEnd({animated: true});
      }, 100);

      setTimeout(() => {
        const botResponse: Message = {
          id: Date.now() + 1,
          text: 'Hi Maryam, How can i help you?',
          isUser: false,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, botResponse]);

        setTimeout(() => {
          flatListRef.current?.scrollToEnd({animated: true});
        }, 100);
      }, 1500);
    }
  };

  const handlePromptPress = (prompt: {title: string}) => {
    setInputText(prompt.title);
  };

  const formatMessageTime = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const formattedHours = hours < 10 ? `0${hours}` : hours;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    return `${formattedHours}:${formattedMinutes}`;
  };

  const renderMessage = ({item}: {item: Message}) => (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: item.isUser ? 'flex-end' : 'flex-start',
        marginBottom: heightPixel(8),
      }}>
      {!item.isUser && <View style={styles.botTail} />}
      <View
        style={[
          styles.messageContainer,
          item.isUser ? styles.userMessage : styles.botMessage,
        ]}>
        <Text
          style={[
            styles.messageText,
            {color: item.isUser ? colors.white : colors.black},
          ]}>
          {item.text}
        </Text>
        <Text
          style={[
            styles.timestampText,
            {
              color: item.isUser ? colors.white : colors.black,
              alignSelf: 'center',
            },
          ]}>
          {formatMessageTime(item.timestamp)}
        </Text>
      </View>
      {item.isUser && <View style={styles.userTail} />}
    </View>
  );

  const renderSuggestedPrompt = ({item}: {item: any}) => (
    <TouchableOpacity
      style={[styles.promptCard, {backgroundColor: colors.background}]}
      onPress={() => handlePromptPress(item)}>
      <Text style={[styles.promptTitle, {color: colors.text}]}>
        {item.title}
      </Text>
      <Text style={[styles.promptSubtitle, {color: colors.text}]}>
        {item.subtitle}
      </Text>
      <View style={styles.promptArrow}>
        <Image
          source={appIcons.uprightArrow}
          style={[styles.arrowIcon]}
          resizeMode="contain"
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ImageBackground
        source={appImages.botChatBackground}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <StatusBar backgroundColor={'transparent'} barStyle="light-content" />
      <View
        style={[
          styles.wrapper,
          {
            paddingTop: top,
            paddingBottom: bottom + keyboardOffset,
          },
        ]}>
        <Header
          canGoBack
          backIconStyle={{tintColor: colors.white}}
          title={'Omniac Bot'}
          showShadow
          titleComponent={
            <View
              style={[
                globalStyles.rowCenter,
                {
                  width: wp(75),
                  gap: widthPixel(6),
                },
              ]}>
              {/* <Image source={appIcons.agent} style={styles.logo} /> */}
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
                size={18}
                font="semiBold"
                style={{lineHeight: 28}}
                color={colors.white}>
                Omniae Bot
              </Text>
            </View>
          }
          containerStyle={{
            paddingHorizontal: wp(3.5),
            paddingVertical: wp(4),
            backgroundColor: 'transparent',
          }}
        />

        <View style={styles.contentContainer}>
          {messages.length === 0 ? (
            <View style={styles.initialContainer}>
              <View style={styles.greetingContainer}>
                <Text size={16} style={[styles.greetingText, {color: '#fff'}]}>
                  How can I help you my friend? 😊
                </Text>
              </View>

              <Spacer height={heightPixel(10)} />

              <FlatList
                data={suggestedPrompts}
                renderItem={renderSuggestedPrompt}
                keyExtractor={item => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.promptsList}
              />
            </View>
          ) : (
            <FlatList
              ref={flatListRef}
              data={messages}
              renderItem={renderMessage}
              keyExtractor={item => item.id.toString()}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.messagesList}
            />
          )}
        </View>

        {/* Input */}
        <View style={[styles.inputContainer]}>
          <View style={[styles.inputWrapper]}>
            <TextInput
              style={[styles.textInput, styles.textInputDynamic]}
              placeholder="Ask me anything..."
              placeholderTextColor={colors.field1}
              value={inputText}
              cursorColor={colors.text}
              onChangeText={setInputText}
              multiline
              numberOfLines={3}
              maxLength={500}
            />
            <TouchableOpacity
              style={[styles.sendButton, styles.sendButtonDynamic]}
              onPress={sendMessage}
              disabled={!inputText.trim()}>
              <Image
                source={appIcons.send}
                style={styles.sendIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const createStyles = (
  colors: ThemeColors,
  top: number,
  bottom: number,
  hasText: boolean,
) =>
  StyleSheet.create({
    container: {flex: 1},
    wrapper: {flex: 1},
    contentContainer: {flex: 1, paddingHorizontal: wp(3.5)},
    initialContainer: {flex: 1},
    greetingContainer: {alignItems: 'center', paddingVertical: hp(3)},
    greetingText: {fontSize: wp(4.5), fontWeight: '500', textAlign: 'center'},
    promptsList: {gap: hp(1)},
    logo: {width: heightPixel(36), height: heightPixel(36)},
    promptCard: {
      padding: wp(6),
      borderRadius: wp(11),
      marginBottom: hp(1),
      borderColor: '#776F6947',
      borderWidth: wp(0.2),
    },
    promptTitle: {fontSize: wp(4), fontWeight: '600', marginBottom: hp(0.5)},
    promptSubtitle: {
      fontSize: wp(3.2),
      lineHeight: wp(4.5),
      paddingRight: wp(8),
    },
    promptArrow: {
      position: 'absolute',
      right: wp(4),
      top: '50%',
      transform: [{translateY: -wp(2)}],
    },
    gradientBorder: {
      borderRadius: heightPixel(50),
      padding: heightPixel(1.5), // thickness of "fake border"
    },
    arrowIcon: {width: heightPixel(24), height: heightPixel(24)},
    messagesList: {paddingVertical: hp(2), gap: hp(1.5)},
    messageContainer: {
      maxWidth: '90%',
      padding: wp(3),
      paddingHorizontal: wp(3),
      borderRadius: wp(3),
      flexDirection: 'row',
      alignItems: 'center',
      gap: wp(5),
      marginBottom: 0.2,
    },
    innerBackground: {
      backgroundColor: colors.border1,
      borderRadius: heightPixel(50),
      overflow: 'hidden', // keeps gradient clean around edges
    },
    icon24x29: {
      width: widthPixel(29),
      height: widthPixel(29),
    },
    userMessage: {
      alignSelf: 'flex-end',
      backgroundColor: colors.gold,
      borderBottomRightRadius: 0,
      flexDirection: 'row-reverse',
    },
    botMessage: {
      alignSelf: 'flex-start',
      backgroundColor: colors.pink,
      borderBottomLeftRadius: 0,
    },
    messageText: {fontSize: wp(3.8), lineHeight: wp(5), maxWidth: '80%'},
    timestampText: {
      fontSize: wp(2.8),
      opacity: 0.7,
      marginTop: heightPixel(4),
    },
    inputContainer: {paddingHorizontal: wp(4)},
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'flex-end',

      borderRadius: wp(6),
      maxHeight: hp(12),
    },
    textInput: {
      flex: 1,
      paddingTop: hp(1.8),
      borderWidth: wp(0.2),
      borderRadius: wp(30),
      paddingHorizontal: wp(5),
      minHeight: heightPixel(58),
      maxHeight: heightPixel(100),
    },
    textInputDynamic: {
      color: colors.text,
      borderColor: `${colors.chatText}47`,
      backgroundColor: colors.background,
      fontFamily: fonts.regular,
      fontSize: fontPixel(16),
    },
    sendButton: {
      width: heightPixel(56),
      height: heightPixel(56),
      borderRadius: heightPixel(58),
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: wp(2),
    },
    sendButtonDynamic: {
      backgroundColor: hasText ? colors.primary : colors.border,
    },
    sendIcon: {
      width: wp(5),
      height: wp(5),
      tintColor: colors.white,
    },

    // tails
    userTail: {
      width: 0,
      height: 0,
      borderTopWidth: 12,

      borderRightWidth: 12,
      borderRightColor: 'transparent',
      transform: [{rotate: '270deg'}],
      marginLeft: -0.5,
      alignSelf: 'flex-end',
      borderTopColor: colors.gold,
    },
    botTail: {
      width: 0,
      height: 0,
      borderTopWidth: 12,
      borderTopColor: colors.pink,
      borderLeftWidth: 12,
      marginRight: -0.5,
      borderLeftColor: 'transparent',
      transform: [{rotate: '90deg'}],
      alignSelf: 'flex-end',
    },
  });

export default ChatBot;
