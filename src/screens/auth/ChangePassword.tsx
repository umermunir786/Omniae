import React, {useState} from 'react';
import {Text, View} from 'react-native';
import {router, useGlobalSearchParams} from 'expo-router';
import {Formik} from 'formik';
import {AuthWrapper, Button, TextInput} from '@/components';
import {colors} from '@/constants/colors';
import {globalStyles} from '@/constants/globalStyles';
import {api} from '@/network/Environment';
import {callApi, Method} from '@/network/NetworkManager';
import {GreenSnackbar} from '@/services/snackbar';
import {resetPasswordform, resetPasswordSchema} from '@/services/validators';

const ChangePassword = () => {
  const {email} = useGlobalSearchParams();
  const formikRef = React.useRef<any>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [cPassword, setCPassword] = useState('');
  const [cPasswordVisible, setCPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (values: typeof resetPasswordform) => {
    try {
      setIsLoading(true);
      callApi({
        method: Method.POST,
        endPoint: api.resetPassword,
        bodyParams: {
          email,
          newPassword: values.newPassword,
        },
        onSuccess: res => {
          // console.log('FORGOT PASSWORD', res);
          GreenSnackbar('Password changed successfully');
          router?.back();
          router?.back();
          router?.back();
        },
      });
    } catch (error) {
    } finally {
      setIsLoading(false);
    }

    // router.navigate("/auth/Login");
  };
  return (
    <AuthWrapper
      canGoBack
      bottomComponent={
        <Button
          isLoading={isLoading}
          title="Change Password"
          // disabled={!emailVal}
          onPress={() => formikRef?.current?.handleSubmit()}
        />
      }>
      <Formik
        innerRef={formikRef}
        initialValues={resetPasswordform}
        validationSchema={resetPasswordSchema}
        onSubmit={handleChange}>
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
          isValid,
        }: any) => (
          <View
            style={{
              flex: 1,
            }}>
            <Text style={[globalStyles?.headerTitle, {color: colors?.black}]}>
              Update Password
            </Text>
            <Text style={[globalStyles?.description]}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
              in risus molestie.
            </Text>
            <TextInput
              noTitle
              leftIcon={appIcons?.passTB}
              placeholder="Enter new password"
              value={values.newPassword}
              onChangeText={handleChange('newPassword')}
              onBlur={handleBlur('newPassword')}
              error={errors.newPassword}
              touched={touched.newPassword}
              autoCapitalize="none"
              secureTextEntry={passwordVisible ? false : true}
              rightIcon={
                passwordVisible
                  ? appIcons?.passwordHide
                  : appIcons?.passwordVisible
              }
              rightIconPress={() => setPasswordVisible(!passwordVisible)}
            />
            <TextInput
              noTitle
              leftIcon={appIcons?.passTB}
              placeholder="Confirm your password"
              value={values.confirmPassword}
              onChangeText={handleChange('confirmPassword')}
              onBlur={handleBlur('confirmPassword')}
              error={errors.confirmPassword}
              touched={touched.confirmPassword}
              secureTextEntry={cPasswordVisible ? false : true}
              rightIcon={
                cPasswordVisible
                  ? appIcons?.passwordHide
                  : appIcons?.passwordVisible
              }
              rightIconPress={() => setCPasswordVisible(!cPasswordVisible)}
            />
          </View>
        )}
      </Formik>
    </AuthWrapper>
  );
};

export default ChangePassword;
