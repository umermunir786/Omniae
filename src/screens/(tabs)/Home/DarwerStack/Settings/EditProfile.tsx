import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {useFormik} from 'formik';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import PhoneInput from '@/components/basic/PhoneInput';
import CountryPickerField from '@/components/complex/CountryPickerField';
import {appIcons, appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {pickImage} from '@/services/helpingMethods';
import {heightPixel, widthPixel, wp} from '@/services/responsive';
import {editProfileForm, editProfileSchema} from '@/services/validators';

const EditProfile = () => {
  const colors = useThemeColor();
  const [imageUri, setImageUri] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [phone, setPhone] = useState('');
  const formik = useFormik({
    validateOnMount: true,
    initialValues: editProfileForm,
    validationSchema: editProfileSchema,
    onSubmit: async values => {
      setIsLoading(true);
      console.log('Form Values', values);
      // Submit logic here
      setTimeout(() => {
        setIsLoading(false);
        router.back();
      }, 1000);
    },
  });

  const handlePick = async (mode: 'camera' | 'gallery') => {
    const uri = await pickImage({mode, aspect: [1, 1], quality: 0.8});
    if (uri) setImageUri(uri);
  };

  return (
    <Wrapper>
      <Header title="Edit Profile" canGoBack />
      <View style={styles.profileContainer}>
        <Image
          source={imageUri ? {uri: imageUri} : appImages.ProfilePlaceHolder}
          style={styles.profileImage}
        />
        <Pressable onPress={() => handlePick('gallery')}>
          <Image source={appIcons.EditIcon} style={styles.editIcon} />
        </Pressable>
      </View>

      <Spacer height={heightPixel(15)} />
      <Text size={16} style={{alignSelf: 'center'}}>
        {'Profile Picture'}
      </Text>
      <Spacer height={heightPixel(10)} />

      <TextInput
        title="Full Name"
        placeholder="Full Name"
        value={formik.values.fullName}
        onChangeText={formik.handleChange('fullName')}
        onBlur={formik.handleBlur('fullName')}
        touched={formik.touched.fullName}
        error={formik.errors.fullName}
      />

      <PhoneInput
        value={formik.values.phone}
        onChange={val => formik.setFieldValue('phone', val)}
        touched={formik.touched.phone}
        error={formik.errors.phone}
      />

      <TextInput
        title="Year of Birth"
        placeholder="YYYY"
        value={formik.values.yearOfBirth}
        onChangeText={formik.handleChange('yearOfBirth')}
        onBlur={formik.handleBlur('yearOfBirth')}
        touched={formik.touched.yearOfBirth}
        error={formik.errors.yearOfBirth}
        keyboardType="decimal-pad"
        maxLength={4}
      />

      <TextInput
        title="Passport Nationality"
        placeholder="Passport Nationality"
        value={formik.values.passportNationality}
        onChangeText={formik.handleChange('passportNationality')}
        onBlur={formik.handleBlur('passportNationality')}
        touched={formik.touched.passportNationality}
        error={formik.errors.passportNationality}
      />

      <TextInput
        title="Country Residence"
        placeholder="Country Residence"
        value={formik.values.countryResidence}
        onChangeText={formik.handleChange('countryResidence')}
        onBlur={formik.handleBlur('countryResidence')}
        touched={formik.touched.countryResidence}
        error={formik.errors.countryResidence}
      />
      <CountryPickerField
        linear={false}
        title="Country Visited"
        placeholder="Country Visited"
        value={formik.values.countryVisited}
        onSelect={selectedCountry =>
          formik.setFieldValue('countryVisited', selectedCountry)
        }
        onBlur={formik.handleBlur('countryVisited')}
        touched={formik.touched.countryVisited}
        error={formik.errors.countryVisited}
        rightIcon={appIcons.ChevronDownIcon}
      />

      <Spacer height={heightPixel(15)} />
      <Text size={14} font={'semiBold'} color={colors.primary}>
        {'Why are we asking for this?'}
      </Text>
      <Text size={12} color={colors.gray600}>
        {
          'We want to enhance your experience with our app, so we need to know your nationality to help you plan your trip better.'
        }
      </Text>
      <Spacer height={heightPixel(30)} />
      <Button
        isLoading={isLoading}
        title="Save Changes"
        onPress={formik.handleSubmit}
      />

      {/* <Loader overlay visible={isLoading} /> */}
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: heightPixel(70),
  },
  profileContainer: {
    width: widthPixel(100),
    height: widthPixel(100),
    borderRadius: wp(15),
    alignSelf: 'center',
    marginTop: heightPixel(10),
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: wp(15),
  },
  editIcon: {
    position: 'absolute',
    width: widthPixel(24),
    height: widthPixel(24),
    right: widthPixel(2),
    bottom: widthPixel(2),
  },
});

export default EditProfile;
