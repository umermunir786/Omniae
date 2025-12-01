import React from 'react';
import {FlatList, Image, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';

const BENEFITS_DATA = [
  {
    title: 'Smart Planning',
    description:
      'AI suggests the best activities, locations, and experiences based on your interests.',
  },
  {
    title: 'Flexible Choices',
    description:
      'You’re always in control. Take over anytime and adjust your plans as you like.',
  },
];

const AiApproval = () => {
  const colors = useThemeColor();
  return (
    <Wrapper scrollable={false}>
      <Header title="AI Waiver/ Approval" />
      <Spacer height={25} />
      <Text size={24} font="medium" color={colors.primary}>
        Hi User Name
      </Text>
      <Text size={16}>
        {`Are you okay with AI participating in your planning? \nIt can do everything for you, except book or make the decision to purchase, or if you prefer to do things on your own.`}
      </Text>
      <Spacer height={25} />
      <Text font="semiBold" size={24}>
        {`Benefits of Omniae Bot`}
      </Text>
      <Spacer height={25} />
      <FlatList
        data={BENEFITS_DATA}
        keyExtractor={KeyExtractor}
        renderItem={({item}) => (
          <View style={{marginBottom: 20, flexDirection: 'row'}}>
            <Image
              source={appIcons.BenefitsIcon}
              style={{width: 40, height: 40, marginRight: 10}}
            />
            <View style={{marginTop: 6}}>
              <Text font="medium" size={18}>
                {item.title}
              </Text>
              <Text color={colors.gray600}>{item.description}</Text>
            </View>
          </View>
        )}
      />
      <Button
        title="I’ll do it myself"
        onPress={() => {
          router.replace('/(tabs)/Home/DarwerStack/Home');
        }}
      />
      <Spacer height={15} />
      <Button
        variant="secondary"
        title="I’m Ready to Use AI"
        onPress={() => {
          router.replace('/(tabs)/Home/DarwerStack/Home');
        }}
      />
    </Wrapper>
  );
};

export default AiApproval;

const styles = StyleSheet.create({});
