import React from 'react';
import {StyleSheet} from 'react-native';
import {router} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, Wrapper} from '@/components';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel} from '@/services/responsive';

const insurancePolicy = [
  {
    title: 'Introduction:',
    description:
      'Lorem Ipsum is simply dummy text of the printing types industry. Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy',
  },
  {
    title: 'Information We Collect:',
    description:
      'Lorem Ipsum is simply dummy text of the printing types industry. Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy',
  },
  {
    title: 'How We Use Your Information:',
    description:
      'Lorem Ipsum is simply dummy text of the printing types industry. Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy',
  },
  {
    title: 'Data Security:',
    description:
      'Lorem Ipsum is simply dummy text of the printing types industry. Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy',
  },
  {
    title: 'Information We Collect:',
    description:
      'Lorem Ipsum is simply dummy text of the printing types industry. Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy Lorem Ipsum has been the industrys standard dummy',
  },
];

const InsurancePolicy = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();

  return (
    <>
      <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header canGoBack title={'Insurance Policy'} />
        <Spacer height={20} />

        {insurancePolicy.map((item, index) => (
          <React.Fragment key={index}>
            <Text size={16} font="semiBold">
              {item.title}
            </Text>
            <Spacer height={10} />
            <Text size={14} font="thin" color={colors.gray600}>
              {item.description}
            </Text>
            <Spacer height={10} />
          </React.Fragment>
        ))}
      </Wrapper>
    </>
  );
};

export default InsurancePolicy;
