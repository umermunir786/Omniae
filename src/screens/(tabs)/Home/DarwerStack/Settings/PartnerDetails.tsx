import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {useFormik} from 'formik';
import Popover from 'react-native-popover-view';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import * as Yup from 'yup';
import {Ionicons} from '@expo/vector-icons';
import {Button, Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import {appIcons} from '@/constants/assets';
import {globalStyles} from '@/constants/globalStyles';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel, wp} from '@/services/responsive';

// Form schema
const travelerSchema = Yup.object().shape({
  selectedMember: Yup.string(),
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  dateOfBirth: Yup.string().required('Date of birth is required'),
  nationality: Yup.string().required('Nationality is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  visaNumber: Yup.string(),
  visaExpiryDate: Yup.string(),
  passportNumber: Yup.string().required('Passport number is required'),
  passportExpiryDate: Yup.string().required('Passport expiry date is required'),
});

const bookingSchema = Yup.object().shape({
  traveler1: travelerSchema,
  traveler2: travelerSchema,
  saveInfo: Yup.boolean(),
});

const initialValues = {
  traveler1: {
    selectedMember: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    nationality: '',
    email: '',
    visaNumber: '',
    visaExpiryDate: '',
    passportNumber: '',
    passportExpiryDate: '',
  },
  traveler2: {
    selectedMember: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    nationality: '',
    email: '',
    visaNumber: '',
    visaExpiryDate: '',
    passportNumber: '',
    passportExpiryDate: '',
  },
  saveInfo: false,
};

const PartnerDetails = () => {
  const colors = useThemeColor();
  const {bottom} = useSafeAreaInsets();
  const {title} = useLocalSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  // States to control expandable sections

  const [selectMember, setSelectMember] = useState(false);

  const [showPopover, setShowPopover] = useState(false);

  const formik = useFormik({
    initialValues,
    validationSchema: bookingSchema,
    onSubmit: async values => {
      setIsLoading(true);
      // console.log('Booking Information:', values);
      // Handle booking submission here
      setTimeout(() => {
        setIsLoading(false);
        router.back();
      }, 2000);
    },
  });
  return (
    <>
      <Wrapper scrollable={true} keyboardProps={{stickyHeaderIndices: [0]}}>
        <Header
          canGoBack
          title={title}
          rightIcon={appIcons.threeDots}
          rightIconStyle={{
            height: heightPixel(24),
            width: heightPixel(24),
            tintColor: colors.text,
          }}
          onRightPress={() => setShowPopover(true)}
        />
        {/* Popover menu */}
        <Popover
          arrowSize={{width: 0, height: 0}} // optional: hide arrow
          isVisible={showPopover}
          onRequestClose={() => setShowPopover(false)}
          popoverStyle={{
            borderRadius: wp(2),
            backgroundColor: colors.background,
          }}
          from={
            <View
              style={{
                position: 'absolute',
                top: 40,
                right: wp(10),

                overflow: 'hidden',
              }}
            />
          }>
          <Pressable
            onPress={() => {
              setShowPopover(false);

              router.back(); // or call delete API here
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: colors.card,

              gap: wp(2),
              padding: 12,
            }}>
            <Image
              source={appIcons.deleteBin}
              style={{
                height: heightPixel(24),
                width: heightPixel(24),
                tintColor: colors.gray600,
              }}
            />
            <Text size={16} style={{lineHeight: 24}}>
              Delete Traveler
            </Text>
          </Pressable>
        </Popover>
        <Spacer height={15} />

        <>
          {selectMember && (
            <View
              style={{
                borderRadius: 10,
                overflow: 'hidden',
                padding: wp(4),
                backgroundColor: colors.card,
                marginHorizontal: wp(0.4),
                borderWidth: 1,
                borderColor: colors.grayLight,
              }}>
              <View style={{}}>
                {[
                  {title: 'Myself', price: '$150'},
                  {title: 'Sister', price: '$50'},
                  {title: 'Mother', price: '$60'},
                  {title: '[Travel Partner’s Name]', price: '$100'},
                ].map((item, index) => {
                  return (
                    <>
                      <Pressable
                        onPress={() => {
                          setSelectedMember(item?.title);
                          setSelectMember(false);
                        }}
                        key={index}
                        style={{
                          // marginHorizontal: 10,
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                        }}>
                        <Text
                          color={colors.black}
                          size={16}
                          style={{marginTop: heightPixel(10)}}>
                          {item.title}
                        </Text>
                      </Pressable>
                    </>
                  );
                })}
              </View>
            </View>
          )}
          <Spacer height={15} />
          <Text size={16} font="semiBold" color={colors.text}>
            {'Personal Information'}
          </Text>

          <TextInput
            placeholder="First Name"
            title="First Name"
            value={formik.values.traveler1.firstName}
            onChangeText={formik.handleChange('traveler1.firstName')}
            onBlur={formik.handleBlur('traveler1.firstName')}
            touched={formik.touched.traveler1?.firstName}
            error={formik.errors.traveler1?.firstName}
          />
          <Spacer height={10} />

          <TextInput
            placeholder="Last Name"
            title="Last Name"
            value={formik.values.traveler1.lastName}
            onChangeText={formik.handleChange('traveler1.lastName')}
            onBlur={formik.handleBlur('traveler1.lastName')}
            touched={formik.touched.traveler1?.lastName}
            error={formik.errors.traveler1?.lastName}
          />
          <Spacer height={10} />
          <TextInput
            placeholder="DD/MM/YYYY"
            title="Date of Birth"
            value={formik.values.traveler1.dateOfBirth}
            onChangeText={formik.handleChange('traveler1.dateOfBirth')}
            onBlur={formik.handleBlur('traveler1.dateOfBirth')}
            touched={formik.touched.traveler1?.dateOfBirth}
            error={formik.errors.traveler1?.dateOfBirth}
          />
          <Spacer height={10} />
          <TextInput
            placeholder="Nationality"
            title="Nationality"
            value={formik.values.traveler1.nationality}
            onChangeText={formik.handleChange('traveler1.nationality')}
            onBlur={formik.handleBlur('traveler1.nationality')}
            touched={formik.touched.traveler1?.nationality}
            error={formik.errors.traveler1?.nationality}
          />
          <Spacer height={10} />
          <TextInput
            placeholder="Email"
            title="Email"
            value={formik.values.traveler1.email}
            onChangeText={formik.handleChange('traveler1.email')}
            onBlur={formik.handleBlur('traveler1.email')}
            touched={formik.touched.traveler1?.email}
            error={formik.errors.traveler1?.email}
            keyboardType="email-address"
          />
          <Spacer height={15} />
          <Text size={16} font="semiBold" color={colors.black}>
            {'Travel Info Information'}
          </Text>

          <TextInput
            placeholder="Visa Number"
            title="Visa Number"
            value={formik.values.traveler1.visaNumber}
            onChangeText={formik.handleChange('traveler1.visaNumber')}
            onBlur={formik.handleBlur('traveler1.visaNumber')}
            touched={formik.touched.traveler1?.visaNumber}
            error={formik.errors.traveler1?.visaNumber}
          />
          <Spacer height={10} />
          <TextInput
            placeholder="Visa Expiry Date"
            title="Visa Expiry Date"
            value={formik.values.traveler1.visaExpiryDate}
            onChangeText={formik.handleChange('traveler1.visaExpiryDate')}
            onBlur={formik.handleBlur('traveler1.visaExpiryDate')}
            touched={formik.touched.traveler1?.visaExpiryDate}
            error={formik.errors.traveler1?.visaExpiryDate}
          />
          <Spacer height={10} />
          <TextInput
            placeholder="Passport Number"
            title="Passport Number"
            value={formik.values.traveler1.passportNumber}
            onChangeText={formik.handleChange('traveler1.passportNumber')}
            onBlur={formik.handleBlur('traveler1.passportNumber')}
            touched={formik.touched.traveler1?.passportNumber}
            error={formik.errors.traveler1?.passportNumber}
          />
          <Spacer height={10} />
          <TextInput
            placeholder="Passport Expiry Date"
            title="Passport Expiry Date"
            value={formik.values.traveler1.passportExpiryDate}
            onChangeText={formik.handleChange('traveler1.passportExpiryDate')}
            onBlur={formik.handleBlur('traveler1.passportExpiryDate')}
            touched={formik.touched.traveler1?.passportExpiryDate}
            error={formik.errors.traveler1?.passportExpiryDate}
          />
          <Spacer height={10} />
          {/* <View style={[globalStyles.rowCenter]}>
            <Pressable
              onPress={() =>
                formik.setFieldValue('saveInfo', !formik.values.saveInfo)
              }>
              <Ionicons
                name={formik.values.saveInfo ? 'checkbox' : 'square-outline'}
                size={wp(4)}
                color={colors.primary}
              />
            </Pressable>
            <Text size={16} style={{marginTop: 3, marginLeft: 10}}>
              Save this user's info for future use
            </Text>
          </View> */}
          <Spacer height={20} />
        </>

        <Spacer height={80} />
      </Wrapper>
      <Button
        style={{position: 'absolute', bottom: bottom}}
        isLoading={isLoading}
        title={'Save'}
        // onPress={formik.handleSubmit}
        onPress={() => {
          router.back();
        }}
        // disabled={formik.isValid}
      />
    </>
  );
};

export default PartnerDetails;

const styles = StyleSheet.create({});
