import React, {useState} from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import {Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {fonts} from '@/constants/fonts';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, heightPixel, hp, wp} from '@/services/responsive';

const CustomerSupport = () => {
  const colors = useThemeColor();
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'What’s up?',
      sender: 'bot',
      time: '10:00 AM',
    },
    {
      id: '2',
      text: 'Good, i finally finished this work, starting to work on the next one',
      sender: 'user',
      time: '10:01 AM',
    },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        text: input,
        sender: 'user',
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    ]);
    setInput('');
  };

  const renderMessage = ({item}: any) => {
    const isUser = item.sender === 'user';
    return (
      <View style={{marginBottom: wp(2)}}>
        <View
          style={[
            styles.messageRow,
            {
              justifyContent: isUser ? 'flex-end' : 'flex-start',
              marginBottom: wp(4),
            },
          ]}>
          {!isUser && (
            <>
              <View
                style={[
                  styles.bubble,
                  {
                    backgroundColor: colors.card,
                    borderTopRightRadius: wp(3),
                    borderBottomLeftRadius: 0,
                    flexDirection: 'row',
                    alignItems: 'center',

                    gap: wp(2),
                  },
                ]}>
                <Image source={appIcons.chatProfile} style={styles.avatar} />
                <Text size={16} color={colors.text}>
                  {item.text}
                </Text>
              </View>
              <Text
                style={{alignSelf: 'center', marginHorizontal: wp(2)}}
                font="regular"
                size={12}
                color={colors.gray600}>
                {item.time}
              </Text>
            </>
          )}
          {isUser && (
            <>
              <Text
                style={{alignSelf: 'center', marginHorizontal: wp(2)}}
                font="regular"
                size={12}
                color={colors.gray600}>
                {item.time}
              </Text>
              <View
                style={[
                  styles.bubble,
                  {
                    backgroundColor: colors.theme,
                    borderBottomRightRadius: 0,
                    borderTopLeftRadius: wp(3),
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: wp(2),
                  },
                ]}>
                <Text size={16} color={colors.white}>
                  {item.text}
                </Text>
              </View>
            </>
          )}
        </View>
      </View>
    );
  };

  return (
    <Wrapper>
      <Header canGoBack title={'Customer Support'} />
      <Spacer height={20} />
      {/* Time below message with divider */}
      <View style={styles.timeDivider}>
        <View style={[styles.line, {backgroundColor: colors.border}]} />
        <Text
          size={12}
          font="thin"
          color={'#9E9E9E'}
          style={{marginHorizontal: 8}}>
          {'May 29'}
        </Text>
        <View style={[styles.line, {backgroundColor: colors.border}]} />
      </View>
      <Spacer height={20} />
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderMessage}
        contentContainerStyle={{
          paddingHorizontal: wp(3),
          paddingVertical: wp(2),
        }}
      />
      <View style={{flexDirection: 'row', gap: wp(2)}}>
        {/* Input Bar */}
        <View style={[styles.inputBar, {backgroundColor: colors.card}]}>
          {/* Send Button (left) */}

          {/* Text Input */}
          <TextInput
            style={[
              styles.input,
              {
                color: colors.text,
                fontSize: fontPixel(14),
                fontFamily: fonts.regular,
                lineHeight: 24,
              },
            ]}
            placeholder="Type a message"
            placeholderTextColor={colors.gray400}
            value={input}
            onChangeText={setInput}
          />

          {/* Clip icon (right) */}
          <Pressable style={{marginRight: wp(2)}}>
            <Image
              source={appIcons.clip}
              style={{width: wp(6), height: wp(6)}}
              resizeMode="contain"
            />
          </Pressable>

          {/* Mic icon (right) */}
          {/* <Pressable>
            <Image
              source={appIcons.mic}
              style={{width: wp(6), height: wp(6)}}
              resizeMode="contain"
            />
          </Pressable> */}
        </View>
        <Pressable
          onPress={sendMessage}
          style={[styles.sendBtn, {backgroundColor: colors.theme}]}>
          <Image
            source={appIcons.send1}
            style={{
              width: heightPixel(28),
              height: heightPixel(28),
              tintColor: colors.background,
            }}
            resizeMode="contain"
          />
        </Pressable>
      </View>
      <Spacer height={hp(1)} />
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  avatar: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
  },
  bubble: {
    maxWidth: '70%',
    paddingHorizontal: wp(3),
    paddingVertical: wp(2.5),
    borderRadius: wp(3),
  },
  timeDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: wp(1.5),
  },
  line: {
    flex: 1,
    height: 1,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    height: heightPixel(60),
    marginBottom: hp(1),
    paddingHorizontal: wp(3),
    borderWidth: wp(0.2),
    borderRadius: wp(4),
  },
  input: {
    flex: 1,
    fontSize: fontPixel(14),
  },
  sendBtn: {
    width: heightPixel(60),
    height: heightPixel(60),
    borderRadius: heightPixel(30),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(2),
    elevation: 4,
    shadowColor: '#E9B41429',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 1,
    shadowRadius: 5,
  },
});

export default CustomerSupport;
