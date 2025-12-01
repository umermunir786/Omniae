import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useFormik} from 'formik';
import {
  Button,
  Header,
  Loader,
  Spacer,
  Text,
  TextInput,
  Wrapper,
} from '@/components';
import SuccessModal from '@/components/complex/auth/SuccessModal';
import {appIcons} from '@/constants/assets';
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel} from '@/services/responsive';
import {resetPasswordform, resetPasswordSchema} from '@/services/validators';

const ChangePassword = () => {
  const colors = useThemeColor();
  const styles = createStyles(colors);

  // 🔹 Separate visibility states
  const [currentPasswordVisible, setCurrentPasswordVisible] = useState(false);
  const [newPasswordVisible, setNewPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const [seconds, setSeconds] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false); // 🔹 initially false

  const formik = useFormik({
    initialValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
    validationSchema: resetPasswordSchema, // 🔹 make sure schema has currentPassword too
    onSubmit: async values => {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setTimeout(() => {
          // ✅ Navigate back to login
          router.back();
        }, 100);
      }, 2000);
    },
  });

  // Countdown logic
  useEffect(() => {
    if (seconds > 0 && showSuccess) {
      const timer = setTimeout(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [seconds, showSuccess]);

  return (
    <Wrapper>
      <Header canGoBack title="Change Password" />
      <Spacer height={20} />

      <View style={{flex: 1, marginVertical: heightPixel(15)}}>
        <Text
          size={16}
          color={colors.gray600}
          font={'thin'}
          style={styles.text}>
          {
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas pulvinar bibendum magna Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas pulvinar bibendum magna. consectetur adipiscing elit. Maecenas pulvinar bibendum magna'
          }
        </Text>

        {/* Current Password */}
        <TextInput
          leftIcon={appIcons?.passTB}
          placeholder="Current Password"
          title="Current Password"
          value={formik.values.currentPassword}
          onChangeText={formik.handleChange('currentPassword')}
          onBlur={formik.handleBlur('currentPassword')}
          error={formik.errors.currentPassword}
          touched={formik.touched.currentPassword}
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

        {/* New Password */}
        <TextInput
          leftIcon={appIcons?.passTB}
          placeholder="New Password"
          title="New Password"
          value={formik.values.newPassword}
          onChangeText={formik.handleChange('newPassword')}
          onBlur={formik.handleBlur('newPassword')}
          error={formik.errors.newPassword}
          touched={formik.touched.newPassword}
          autoCapitalize="none"
          secureTextEntry={!newPasswordVisible}
          rightIcon={
            newPasswordVisible
              ? appIcons?.passwordVisible
              : appIcons?.passwordHide
          }
          rightIconPress={() => setNewPasswordVisible(!newPasswordVisible)}
        />

        {/* Confirm Password */}
        <TextInput
          leftIcon={appIcons?.passTB}
          placeholder="Confirm New Password"
          title="Confirm New Password"
          value={formik.values.confirmPassword}
          onChangeText={formik.handleChange('confirmPassword')}
          onBlur={formik.handleBlur('confirmPassword')}
          error={formik.errors.confirmPassword}
          touched={formik.touched.confirmPassword}
          autoCapitalize="none"
          secureTextEntry={!confirmPasswordVisible}
          rightIcon={
            confirmPasswordVisible
              ? appIcons?.passwordVisible
              : appIcons?.passwordHide
          }
          rightIconPress={() =>
            setConfirmPasswordVisible(!confirmPasswordVisible)
          }
        />

        {/* Save Button */}
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            marginTop: heightPixel(15),
          }}>
          <Button
            title={'Save Changes'}
            onPress={formik.handleSubmit}
            isLoading={isLoading}
          />
        </View>
      </View>

      {/* Loader + Modal */}
      <Loader visible={isLoading} />
      <SuccessModal
        title="Password Changed Successfully"
        message="Lorem ipsum dolor sit amet, consectetur adiposcing elit, sed do eiusmod tempor incididunt ut labore"
        visible={showSuccess}
        onClose={() => {}}
      />
    </Wrapper>
  );
};

export default ChangePassword;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    text: {
      textAlign: 'left',
      width: '97%',
    },
    bottomText: {
      textAlign: 'center',
      marginTop: heightPixel(10),
    },
  });
