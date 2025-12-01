import * as Yup from 'yup';

export const signupForm = {
  email: '',
  password: '',
  confirmPassword: '',
};

export const loginForm = {
  email: '',
  password: '',
};

export const resetPasswordform = {
  newPassword: '',
  confirmPassword: '',
};

export const createProfileForm = {
  fullName: '',
  phone: '',
  yearOfBirth: '',
  passportNationality: '',
  countryResidence: '',
};
export const editProfileForm = {
  fullName: '',
  phone: '',
  yearOfBirth: '',
  passportNationality: '',
  countryResidence: '',
  countryVisited: '',
};

export const signupSchema = Yup.object().shape({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters long')
    .matches(
      /^(?=.*[A-Z])(?=.*[^A-Za-z0-9])/,
      'Password must include at least 1 capital letter and 1 symbol',
    )
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
});

export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  password: Yup.string().required('Password is required'),
});

export const resetPasswordSchema = Yup.object().shape({
  newPassword: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('New password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Passwords must match')
    .required('Please confirm your new password'),
});

export const createProfileSchema = Yup.object().shape({
  fullName: Yup.string()
    .required('Full name is required')
    .min(3, 'Full name must be at least 3 characters'),
  phone: Yup.string()
    .min(10, 'Invalid phone number')
    .required('Phone number is required'),
  yearOfBirth: Yup.string().required('Year of birth is required'),
  passportNationality: Yup.string().required(
    'Passport nationality is required',
  ),
  countryResidence: Yup.string().required('Country residence is required'),
});

export const editProfileSchema = Yup.object().shape({
  fullName: Yup.string()
    .required('Full name is required')
    .min(3, 'Full name must be at least 3 characters'),
  phone: Yup.string()
    .min(10, 'Invalid phone number')
    .required('Phone number is required'),
  yearOfBirth: Yup.string().required('Year of birth is required'),
  passportNationality: Yup.string().required(
    'Passport nationality is required',
  ),
  countryResidence: Yup.string().required('Country residence is required'),
  countryVisited: Yup.string().required('Country visited is required'),
});
