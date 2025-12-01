import React, {useState} from 'react';
import {Image, View} from 'react-native';
import {router} from 'expo-router';
import {useFormik} from 'formik';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel} from '@/services/responsive';

const DeleteAccount = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();

  const [currentPasswordVisible, setCurrentPasswordVisible] = useState(false);

  const formik = useFormik({
    initialValues: {password: ''},
    onSubmit: values => {
      console.log('Password submitted:', values.password);
      router.navigate({
        pathname: '/(tabs)/Home/DarwerStack/Settings/DeleteOTPVerify',
      });
      formik.resetForm();
    },
  });

  return (
    <Wrapper scrollable keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'Delete Account'} />
      <Spacer height={20} />
      <View style={[globalStyles.rowCenter, {gap: 10}]}>
        <Image source={appIcons.danger} style={{width: 24, height: 24}} />
        <Text
          style={{lineHeight: 24}}
          size={16}
          font="medium"
          color={colors.danger1}>
          Delete your account will:
        </Text>
      </View>
      <Spacer height={10} />
      <Text style={{lineHeight: 22}} size={14}>
        We're sorry to see you go. If you're sure you want to delete your
        Project Stacy App account, please be aware that this action is permanent
        and cannot be undone. All of your personal information, including your
        information and settings, will be permanently deleted.
      </Text>

      <Spacer height={20} />

      <Text style={{lineHeight: 22}} size={14}>
        If you're having trouble with your account or have concerns, please
        reach out to us at [contact email or support page] before proceeding
        with the account deletion. We'd love to help you resolve any issues and
        keep you as a valued Stacy App user.
      </Text>

      {/* Current Password */}
      <TextInput
        leftIcon={appIcons?.passTB}
        placeholder="Password"
        title="Password"
        value={formik.values.password}
        onChangeText={formik.handleChange('password')}
        onBlur={formik.handleBlur('password')}
        error={formik.errors.password}
        touched={formik.touched.password}
        autoCapitalize="none"
        secureTextEntry={!currentPasswordVisible}
        rightIcon={
          currentPasswordVisible
            ? appIcons?.passwordVisible
            : appIcons?.passwordHide
        }
        rightIconPress={() =>
          setCurrentPasswordVisible(!currentPasswordVisible)
        }
      />

      <Spacer height={10} />

      <Text color="#9E9E9E" font="thin" style={{lineHeight: 22}} size={14}>
        To delete your account, please enter your password in the field below
        and confirm your decision by clicking the 'Delete My Account' button.
      </Text>

      <View
        style={{
          flex: 1,
          justifyContent: 'flex-end',
          marginTop: heightPixel(15),
        }}>
        <Button
          style={{
            backgroundColor: colors.primary,
          }}
          title="Delete Account"
          onPress={() => {
            if (formik.isValid) {
              formik.handleSubmit();
            }
          }}
          disabled={!formik.isValid}
        />
      </View>
    </Wrapper>
  );
};

export default DeleteAccount;
