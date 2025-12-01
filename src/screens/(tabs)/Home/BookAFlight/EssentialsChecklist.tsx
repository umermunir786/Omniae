import React, {useState} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {wp} from '@/services/responsive';

const EssentialsChecklist = () => {
  const colors = useThemeColor();
  const [name, setName] = useState('');
  const [name2, setName2] = useState('');
  return (
    <Wrapper scrollable={false}>
      <Header
        canGoBack
        title="Add in Essentials Checklist"
        titleStyle={{width: wp(70)}}
      />
      <Spacer height={10} />

      <Text size={16} color={colors.gray600}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit maecenas
        pulvinar.
      </Text>
      <Spacer height={25} />
      <View style={globalStyles.flex}>
        <TextInput
          placeholder="Enter Name"
          value={name}
          onChangeText={txt => {
            setName(txt);
          }}
        />
        <Spacer height={10} />
        <TextInput
          placeholder="Enter Name"
          value={name2}
          onChangeText={txt => {
            setName2(txt);
          }}
        />
        <Spacer height={20} />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}>
          <Image
            source={appIcons.plusCircleFill}
            style={{width: 24, height: 24}}
          />
          <Text size={14} font="medium" color={colors.theme}>
            Add more items
          </Text>
        </View>
      </View>
      <Button
        title="Add to Add in Essentials"
        style={{}}
        onPress={() => {
          router.back();
          // router.navigate({
          //   pathname: "/(tabs)/Home/BookAFlight/WhatToPack",
          // });
        }}
      />
    </Wrapper>
  );
};

export default EssentialsChecklist;

const styles = StyleSheet.create({});
