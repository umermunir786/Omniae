import React, {useState} from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {router} from 'expo-router';
import {Header, Spacer, Text, Wrapper} from '@/components';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {useThemeColor} from '@/hooks/useThemeColor';

const HealthnSafety = () => {
  const colors = useThemeColor();
  const [country, setCountry] = useState<string>('');
  return (
    <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title="Health & Safety" />
      <Spacer height={20} />

      <CountryPickerField
        value={country || ''}
        onSelect={selectedCountry => setCountry(selectedCountry)}
      />
      <Spacer height={20} />
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <Text size={16} font="semiBold" style={styles.heading}>
          Vaccination Requirements:
        </Text>
        <Text size={14} font="thin" style={styles.paragraph}>
          Lorem Ipsum is simply dummy text of the printing typesetting industry.
          Lorem Ipsum has been the industry's standard dummy text ever since the
          1500s, Hey when an unknown printer took a galley of type and scrambled
          it to make a type specimen book.
        </Text>

        <Text size={14} font="thin" style={styles.paragraph}>
          Lorem Ipsum is simply dummy text of the printing typesetting industry.
          Lorem Ipsum has been the industry's standard dummy text ever since the
          1500s, Hey when an unknown printer took a galley of type and scrambled
          it to make a type specimen book.
        </Text>

        <Text size={14} font="thin" style={styles.bullet}>
          • Lorem Ipsum is simply dummy text of the printing tye
        </Text>
        <Text size={14} font="thin" style={styles.bullet}>
          • Lorem Ipsum is simply dummy text of the printing tye
        </Text>
        <Text size={14} font="thin" style={styles.bullet}>
          • Lorem Ipsum is simply dummy text of the printing tye
        </Text>
        <Text size={14} font="thin" style={styles.bullet}>
          • Lorem Ipsum is simply dummy text of the printing tye
        </Text>
        <Text size={14} font="thin" style={styles.bullet}>
          • Lorem Ipsum is simply dummy text of the printing tye
        </Text>

        <Text size={14} font="thin" style={styles.paragraph}>
          Lorem Ipsum is simply dummy text of the printing typesetting industry.
          Lorem Ipsum has been the industry's standard dummy text ever since the
          1500s, Hey when an unknown printer took a galley of type and scrambled
          it to make a type specimen book.
        </Text>

        <Text size={14} font="thin" style={styles.paragraph}>
          Lorem Ipsum is simply dummy text of the printing typesetting industry.
          Lorem Ipsum has been the industry's standard dummy text ever since the
          1500s, Hey when an unknown printer took a galley of type and scrambled
          it to make a type specimen book.
        </Text>

        <Text size={16} font="semiBold" style={styles.heading}>
          Safety Tips for Women:
        </Text>

        <Text size={14} font="thin" style={styles.paragraph}>
          Let a trusted friend or family member know your plans and check in
          with them regularly. This ensures someone always knows where you are
          and can help if something goes wrong.
        </Text>
        <Spacer height={10} />
        <Text size={14} font="thin" style={styles.paragraph}>
          A few simple self-defense moves can give you more confidence and
          security. Knowing how to protect yourself can make a big difference in
          an emergency.
        </Text>
        <Spacer height={10} />
        <Text size={14} font="thin" style={styles.paragraph}>
          Carry your essentials—passport, money, phone—in a secure bag or money
          belt. Keeping your valuables safe reduces the risk of theft and lets
          you explore freely.
        </Text>
        <Spacer height={10} />
        <Text size={14} font="thin" style={styles.paragraph}>
          {
            '• Use a money belt or anti-theft bag.\n• Don’t carry too much cash at once.\n• Keep copies of your passport and ID in a separate place.'
          }
        </Text>
        <Spacer height={10} />
        <Text size={14} font="thin" style={styles.paragraph}>
          {
            'Always choose safe and reliable transportation. Book rides from reputable companies and avoid sharing rides with strangers if you’re not comfortable.'
          }
        </Text>
        <Text
          onPress={() =>
            router.navigate({
              pathname: '/(tabs)/Home/DarwerStack/AllDonts',
              params: {type: 'What not to wear'},
            })
          }
          style={{textDecorationLine: 'underline'}}
          font="semiBold"
          size={14}
          color={colors.primary}>
          {'What not to wear'}
        </Text>
        <Spacer height={30} />
        <Text size={16} font="semiBold" style={styles.heading}>
          How travel affects your menstrual cycle
        </Text>
        <Spacer height={10} />
        <Text size={14} font="thin" style={styles.paragraph}>
          {"Travel can affect your menstrual cycle due to changes in your body's natural rhythm and routine. Factors like time zone differences, stress, changes in sleep patterns, and dietary adjustments can all play a role in potentially delaying or disrupting your period.\n" +
            "Here's a more detailed explanation:\n" +
            "1. Disrupted Circadian Rhythm:\n• Traveling across time zones disrupts your body's internal clock (circadian rhythm).\n• This rhythm regulates hormone release, including those involved in the menstrual cycle.\n• Adjusting to a new time zone can temporarily throw off hormone balance, potentially leading to a delayed period.\n" +
            '2. Stress:\n• Travel, even exciting travel, can be stressful.\n• Stress hormones can interfere with the regular release of reproductive hormones, potentially delaying ovulation and menstruation.\n• This stress can stem from various factors like travel logistics, unfamiliar environments, and unexpected delays.\n' +
            '3. Sleep Disruption:\n• Changes in sleep schedules, whether due to jet lag or altered routines, can impact your menstrual cycle.\n• Sleep is crucial for hormone regulation, and disruptions can affect the timing of your period.\n' +
            '4. Diet Changes:\n• Altered eating patterns and different food choices while traveling can also influence hormone levels.\n• Changes in hydration can also have an effect.\n• These dietary shifts may contribute to cycle irregularities.\n' +
            '5. Other Factors:\n• Altitude changes during travel can also impact menstruation.\n• The combined effects of these factors can manifest as a delayed, earlier, or even skipped period.'}
        </Text>
      </ScrollView>
    </Wrapper>
  );
};

export default HealthnSafety;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
  },
  heading: {
    marginBottom: 10,
  },
  paragraph: {
    marginBottom: 10,
    lineHeight: 22,
  },
  bullet: {
    marginBottom: 10,
    lineHeight: 22,
  },
});
