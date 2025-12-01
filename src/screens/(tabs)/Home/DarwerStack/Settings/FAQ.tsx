import React, {useState} from 'react';
import {
  Image,
  LayoutAnimation,
  Platform,
  Pressable,
  UIManager,
  View,
} from 'react-native';
import {Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {getThemedGlobalStyles, globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, wp} from '@/services/responsive';

// Enable LayoutAnimation for Android
if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQ = () => {
  const colors = useThemeColor();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqData = [
    {
      question: 'Lorem Ipsum is simply dummy...',
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    },
    {
      question: 'Lorem Ipsum is simply dummy...',
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    },
    {
      question: 'Lorem Ipsum is simply dummy...',
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    },
    {
      question: 'Lorem Ipsum is simply dummy...',
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    },
    {
      question: 'Lorem Ipsum is simply dummy...',
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    },
    {
      question: 'Lorem Ipsum is simply dummy...',
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    },
    {
      question: 'Lorem Ipsum is simply dummy...',
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    },
    {
      question: 'Lorem Ipsum is simply dummy...',
      answer:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    },
  ];

  const toggleExpand = (index: number) => {
    LayoutAnimation.easeInEaseOut();
    setExpandedIndex(expandedIndex === index ? null : index);
  };
  const themedGlobalStyles = getThemedGlobalStyles(colors);
  return (
    <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={"FAQ's"} />
      <Spacer height={20} />

      {faqData.map((item, index) => (
        <View
          key={index}
          style={{
            marginBottom: hp(1.5),
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.grayLight,
            backgroundColor: colors.card,
            overflow: 'hidden',
          }}>
          {/* Question row */}
          <TextInput
            editable={false}
            value={item.question}
            onChange={() => {}}
            rightIconStyle={{tintColor: colors.text}}
            rightIconPress={() => toggleExpand(index)}
            rightIcon={
              expandedIndex === index
                ? appIcons.chevronUpThin
                : appIcons.ChevronDownThinIcon
            }
          />

          {/* Answer (only visible when expanded) */}
          {expandedIndex === index && (
            <>
              <View
                style={[
                  themedGlobalStyles.spacer,
                  {
                    marginHorizontal: wp(3.5),
                    marginBottom: hp(3),
                    backgroundColor: colors.gray,
                  },
                ]}
              />
              <View style={{paddingHorizontal: wp(4), paddingBottom: hp(2)}}>
                <Text
                  size={12}
                  style={{lineHeight: 22}}
                  font="thin"
                  color={colors.text}>
                  {item.answer}
                </Text>
              </View>
            </>
          )}
        </View>
      ))}
    </Wrapper>
  );
};

export default FAQ;
