import React, {useState} from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import {useThemeColor} from '@/hooks/useThemeColor';
import {widthPixel, wp} from '@/services/responsive';
import {useThemeStore} from '@/store/slices/themeSlice';

const ShareTips = () => {
  const colors = useThemeColor();
  const [isSelected, setIsSelected] = useState<number | null>(0);
  const [mail, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const {theme} = useThemeStore();
  return (
    <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'Share Trip'} />
      <Spacer height={20} />
      <View style={{flex: 1}}>
        <TextInput
          placeholder="Enter Email Address"
          title="Share trips with:"
          value={mail}
          onChangeText={e => setEmail(e)}
          onBlur={() => {}}
          touched={false}
          error={''}
        />
        <Spacer height={10} />
        <TextInput
          placeholder="Enter message"
          title="Write message for recipient:"
          value={message}
          onChangeText={e => setMessage(e)}
          onBlur={() => {}}
          touched={false}
          error={''}
        />
        <Spacer height={20} />
        <Text size={16} font="semiBold" color={colors.black}>
          {'Permission of recipients'}
        </Text>
        <Spacer height={20} />
        {[{name: 'Can View'}, {name: 'Can View & Edit'}].map((item, index) => (
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setIsSelected(index)}
            key={index}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              backgroundColor: colors.card,
              borderRadius: wp(3),
              padding: wp(3.5),
              marginBottom: wp(5),
            }}>
            <Text size={14} font="thin" color={colors.text}>
              {item.name}
            </Text>
            <View
              style={{
                borderWidth: wp(0.2),
                borderColor: colors.primary,
                backgroundColor: theme == 'dark' ? colors.white : 'transparent',
                borderRadius: wp(10),
                height: widthPixel(22),
                width: widthPixel(22),
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              {isSelected === index && (
                <View
                  style={{
                    width: widthPixel(12),
                    height: widthPixel(12),
                    borderRadius: widthPixel(7),
                    backgroundColor: colors.primary,
                  }}
                />
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>
      <Button onPress={() => {}} title={'Share Trip'} />
    </Wrapper>
  );
};

export default ShareTips;

const styles = StyleSheet.create({});
