import {router} from 'expo-router';
import {heightPixel, widthPixel} from '@/services/responsive';
import {appIcons, appImages} from './assets';

export const COUNTRIES = [
  'Afghanistan',
  'Albania',
  'Algeria',
  'AmericanSamoa',
  'Andorra',
  'Angola',
  'Anguilla',
  'Antarctica',
  'Antigua and Barbuda',
  'Argentina',
  'Armenia',
  'Aruba',
  'Australia',
  'Austria',
  'Azerbaijan',
  'Bahamas',
  'Bahrain',
  'Bangladesh',
  'Barbados',
  'Belarus',
  'Belgium',
  'Belize',
  'Benin',
  'Bermuda',
  'Bhutan',
  'Bolivia, Plurinational State of Bolivia',
  'Bosnia and Herzegovina',
  'Botswana',
  'Bouvet Island',
  'Brazil',
  'British Indian Ocean Territory',
  'Brunei Darussalam',
  'Bulgaria',
  'Burkina Faso',
  'Burundi',
  'Cambodia',
  'Cameroon',
  'Canada',
  'Cape Verde',
  'Cayman Islands',
  'Central African Republic',
  'Chad',
  'Chile',
  'China',
  'Christmas Island',
  'Cocos (Keeling) Islands',
  'Colombia',
  'Comoros',
  'Congo',
  'Congo, The Democratic Republic of the',
  'Cook Islands',
  'Costa Rica',
  'Ivory Coast',
  'Croatia',
  'Cuba',
  'Cyprus',
  'Czech Republic',
  'Denmark',
  'Djibouti',
  'Dominica',
  'Dominican Republic',
  'Ecuador',
  'Egypt',
  'El Salvador',
  'Equatorial Guinea',
  'Eritrea',
  'Estonia',
  'Ethiopia',
  'Falkland Islands',
  'Faroe Islands',
  'Fiji',
  'Finland',
  'France',
  'French Polynesia',
  'French Southern and Antarctic Lands',
  'Gabon',
  'Gambia',
  'Georgia',
  'Germany',
  'Ghana',
  'Gibraltar',
  'Greece',
  'Greenland',
  'Grenada',
  'Guadeloupe',
  'Guam',
  'Guatemala',
  'Guernsey',
  'Guinea',
  'Guinea-Bissau',
  'Guyana',
  'Haiti',
  'Heard Island and McDonald Islands',
  'Vatican City State (Holy See)',
  'Honduras',
  'Hong Kong',
  'Hungary',
  'Iceland',
  'India',
  'Indonesia',
  'Iran, Islamic Republic of',
  'Iraq',
  'Ireland',
  'Isle of Man',
  'Israel',
  'Italy',
  'Jamaica',
  'Japan',
  'Jersey',
  'Jordan',
  'Kazakhstan',
  'Kenya',
  'Kiribati',
  'North Korea',
  'South Korea',
  'Kuwait',
  'Kyrgyzstan',
  'Laos',
  'Latvia',
  'Lebanon',
  'Lesotho',
  'Liberia',
  'Libyan Arab Jamahiriya',
  'Liechtenstein',
  'Lithuania',
  'Luxembourg',
  'Macau',
  'Macedonia, The Former Yugoslav Republic of',
  'Madagascar',
  'Malawi',
  'Malaysia',
  'Maldives',
  'Mali',
  'Malta',
  'Marshall Islands',
  'Martinique',
  'Mauritania',
  'Mauritius',
  'Mayotte',
  'Mexico',
  'Micronesia, Federated States of',
  'Moldova, Republic of',
  'Monaco',
  'Mongolia',
  'Montenegro',
  'Montserrat',
  'Morocco',
  'Mozambique',
  'Myanmar',
  'Namibia',
  'Nauru',
  'Nepal',
  'Netherlands',
  'Netherlands Antilles',
  'New Caledonia',
  'New Zealand',
  'Nicaragua',
  'Niger',
  'Nigeria',
  'Niue',
  'Norfolk Island',
  'Northern Mariana Islands',
  'Norway',
  'Oman',
  'Pakistan',
  'Palau',
  'Palestinian Territory, Occupied',
  'Panama',
  'Papua New Guinea',
  'Paraguay',
  'Peru',
  'Philippines',
  'Pitcairn',
  'Poland',
  'Portugal',
  'Puerto Rico',
  'Qatar',
  'Réunion',
  'Romania',
  'Russia',
  'Rwanda',
  'Saint Helena, Ascension and Tristan Da Cunha',
  'Saint Kitts and Nevis',
  'Saint Lucia',
  'Saint Pierre and Miquelon',
  'Saint Vincent and the Grenadines',
  'Samoa',
  'San Marino',
  'Sao Tome and Principe',
  'Saudi Arabia',
  'Senegal',
  'Serbia',
  'Seychelles',
  'Sierra Leone',
  'Singapore',
  'Slovakia',
  'Slovenia',
  'Solomon Islands',
  'Somalia',
  'South Africa',
  'South Georgia and the South Sandwich Islands',
  'Spain',
  'Sri Lanka',
  'Sudan',
  'Suriname',
  'Svalbard and Jan Mayen',
  'Swaziland',
  'Sweden',
  'Switzerland',
  'Syria',
  'Taiwan',
  'Tajikistan',
  'Tanzania, United Republic of',
  'Thailand',
  'Timor-Leste',
  'Togo',
  'Tokelau',
  'Tonga',
  'Trinidad and Tobago',
  'Tunisia',
  'Turkey',
  'Turkmenistan',
  'Turks and Caicos Islands',
  'Tuvalu',
  'Uganda',
  'Ukraine',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
  'United States Minor Outlying Islands',
  'Uruguay',
  'Uzbekistan',
  'Vanuatu',
  'Venezuela, Bolivarian Republic of',
  'Vietnam',
  'Virgin Islands, British',
  'Virgin Islands, U.S.',
  'Wallis and Futuna',
  'Western Sahara',
  'Yemen',
  'Zambia',
  'Zimbabwe',
];

export const AGE_DATA = Array.from({length: 50}, (_, i) => i + 4);

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export const HOME_CARD_DATA = [
  {
    title: 'Book a Trip',
    description:
      'Duis aute irure dolor in reprehen in voluptate velit esse cillum d duis aute. ',
    icon: appIcons.bookATrip,
    iconStyle: {
      width: widthPixel(110),
      height: heightPixel(110),
      borderRadius: 6,
    },
    onPress: () =>
      router.navigate('/(tabs)/Home/BookATrip/PersonalizedExperience'),
  },
  {
    title: 'Plan a Trip',
    description:
      'Duis aute irure dolor in reprehen in voluptate velit esse cillum d duis aute. ',
    icon: appIcons.planATrip,
    iconStyle: {
      width: widthPixel(110),
      height: heightPixel(110),
      borderRadius: 6,
    },
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/PlanATrip/PlanATripHome',
        params: {from: 'home'},
      });
    },
  },
  {
    title: 'Not sure where to go?',
    description:
      'Duis aute irure dolor in reprehen in voluptate velit esse cillum d duis aute. ',
    icon: appIcons.notSure,
    iconStyle: {
      width: widthPixel(110),
      height: heightPixel(110),
      borderRadius: 6,
    },
    onPress: () => router.navigate('/(tabs)/Home/WhereToGo/NotSureWhereToGo'),
  },
];

export const BOOK_TRIP_DATA = [
  {
    id: 1,
    title: 'Book a Flight',
    icon: appImages.bookAFlight,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/BookATrip/BookAFlight',
        params: {type: 'flight'},
      });
    },
  },
  {
    id: 2,
    title: 'Book a Stay',
    icon: appImages.bookAStay,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/BookAHotel/BookAStay',
        params: {type: 'hotel'},
      });
    },
  },
  {
    id: 3,
    title: 'Book a Package',
    icon: appImages.bookAPackage,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/BookAPackage/PopularPackages',
        params: {type: 'package'},
      });
    },
  },
  {
    id: 4,
    title: 'Add Activities',
    icon: appImages.addActivities,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/AddActivities/Activities',
        params: {type: 'activity'},
      });
    },
  },
];
export const BOOK_TRIP_STATUS = [
  {
    id: 1,
    title: 'Book a Flight',
    icon: appImages.bookAFlight,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/BookATrip/BookAFlight'});
    },
  },
  {
    id: 2,
    title: 'Book a Stay',
    icon: appImages.bookAStay,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/BookAHotel/BookAStay'});
    },
  },
  {
    id: 3,
    title: 'Book a Package',
    icon: appImages.bookAPackage,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/BookAPackage/PopularPackages',
        params: {type: 'package'},
      });
    },
  },
  {
    id: 4,
    title: 'Add Activities',
    icon: appImages.addActivities,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/AddActivities/Activities'});
    },
  },
];

export const BOOK_TRIP_DO = [
  {
    id: 1,
    title: 'All the Musts',
    icon: appIcons.musts,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllMusts'});
    },
  },
  {
    id: 2,
    title: "All the Don'ts",
    icon: appIcons.donts,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllDonts'});
    },
  },
  {
    id: 3,
    title: "All the Do's",
    icon: appIcons.dos,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/PlanATrip/AllDos'});
    },
  },
  {
    id: 4,
    title: 'What to Pack',
    icon: appIcons.whatToPack,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/BookAFlight/WhatToPack',
      });
    },
  },
];

export const TRAVEL_TIPS = [
  {
    id: 1,
    title: 'Tailored travel support ',
    icon: appIcons.tip1,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/DarwerStack/TravelTips/TailoredTravelSupport',
      });
    },
  },
  {
    id: 2,
    title: 'Jet lag tips for toddlers',
    icon: appIcons.tip2,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/DarwerStack/TravelTips/JetLagTipsForToddlers',
      });
    },
  },
  {
    id: 3,
    title: 'Kid-friendly tour suggestions',
    icon: appIcons.tip3,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/DarwerStack/TravelTips/KidFriendly',
      });
    },
  },
  {
    id: 4,
    title: 'Airline/airport tips ',
    icon: appIcons.tip4,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/DarwerStack/TravelTips/AirLineTips',
      });
    },
  },
  {
    id: 5,
    title: 'Packing reminders',
    icon: appIcons.tip5,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/DarwerStack/TravelTips/PackingReminders',
      });
    },
  },
  {
    id: 6,
    title: 'Airport cheat sheet',
    icon: appIcons.tip6,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/DarwerStack/TravelTips/CheetSheet',
      });
    },
  },
  {
    id: 7,
    title: 'Best travel hacks ',
    icon: appIcons.tip7,
    onPress: () => {
      router.navigate({
        pathname: '/(tabs)/Home/DarwerStack/TravelTips/TravelHacks',
      });
    },
  },
  {
    id: 8,
    title: 'Specific Country Travel Tips',
    icon: appIcons.tip4,
    onPress: () => {
      router.navigate({
        pathname:
          '/(tabs)/Home/DarwerStack/TravelTips/SpecificCountryTravelTips',
      });
    },
  },
];

export const TYPE_TRIP_DATA = [
  {
    id: 1,
    title: 'Low Adventure (Relaxed/ Cultural)',
    icon: appIcons.FlightIcon,
    heading: 'Perfect for:',
    description:
      '• Scenic drives and gentle hikes\n• Museums, historical sites, food tours\n• Spa days, beach lounging\n• City walks, and river cruises.',
    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 2,
    title: 'Moderate Adventure (Balanced)',
    icon: appIcons.StayIcon,
    heading: 'Perfect for:',
    description:
      '• Active travelers who want variety\n• Longer hikes and biking tours\n• Kayaking or snorkeling\n• Cooking classes or artisan workshops\n• Wildlife safaris and off-the-beaten-path villages',
    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 3,
    title: 'High Adventure (Thrill-Seeking)',
    icon: appIcons.PackageIcon,
    heading: 'Perfect for:',
    description:
      '• Adrenaline junkies or nature lovers looking for\n   challenge.\n• Mountain climbing, white-water rafting, or ziplining\n• Backpacking and multi-day treks\n• Remote jungle or desert exploration\n• Scuba diving or paraglidin',
    onPress: () => {},
    onPressInfo: () => {},
  },
];
export const TYPE_TRAVELING_DATA = [
  {
    id: 1,
    title: 'Luxury traveler',
    heading: 'Perfect for:',
    description:
      '• Active travelers who want variety\n• Longer hikes and biking tours\n• Kayaking or snorkeling\n• Cooking classes or artisan workshops\n• Wildlife safaris and off-the-beaten-path villages',
    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 2,
    title: 'Budget traveler',
    icon: appIcons.StayIcon,
    heading: 'Perfect for:',
    description:
      '• Active travelers who want variety\n• Longer hikes and biking tours\n• Kayaking or snorkeling\n• Cooking classes or artisan workshops\n• Wildlife safaris and off-the-beaten-path villages',
    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 3,
    title: 'Backpacker',
    icon: appIcons.PackageIcon,
    heading: 'Perfect for:',
    description:
      '• Mountain climbing, white-water rafting, or ziplining\n• Backpacking and multi-day treks\n• Remote jungle or desert exploration\n• Scuba diving or paragliding',
    onPress: () => {},
    onPressInfo: () => {},
  },
];

export const TYPE_TRIP_PLANNING_DATA = [
  {
    id: 1,
    title: 'Solo trip',
    icon: appIcons.FlightIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 2,
    title: 'Mom & Daughter Trip',
    icon: appIcons.StayIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 3,
    title: 'Family Trip',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 4,
    title: 'Bachelorette',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 5,
    title: 'Romantic Getaway',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 6,
    title: 'Baby Moon',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 7,
    title: 'Friends trip',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 8,
    title: 'Girls trip',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
];

export const EXPERIENCE_LOOKING_FOR_DATA = [
  {
    id: 1,
    title: 'Cultural',
  },
  {
    id: 2,
    title: 'Foodie',
    icon: appIcons.StayIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 3,
    title: 'Adventure',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 4,
    title: 'Off the beaten path',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 5,
    title: 'Instagramable places',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 6,
    title: 'Tourist must see/do',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 7,
    title: 'Relaxation',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 8,
    title: 'Shopping',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 9,
    title: 'Child friendly',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
  {
    id: 10,
    title: 'Pet Friendly',
    icon: appIcons.PackageIcon,

    onPress: () => {},
    onPressInfo: () => {},
  },
];

export const FLIGHTS = [
  {
    id: '0',
    airline: 'Qatar Airways',
    flightClass: 'Economy',
    price: '$40.00',
    departureLocation: 'Apex Square',
    departureTime: '06:00 AM',
    departureDate: '25 Dec 2023',
    arrivalLocation: 'Pristine St.',
    arrivalTime: '06:20 AM',
    arrivalDate: '25 Dec 2023',
    duration: '1h 20m',
    flightNumber: 'AA-89',
    isNonStop: true,
  },
  {
    id: '1',
    airline: 'Emirates',
    flightClass: 'Business',
    price: '$120.00',
    departureLocation: 'Sunset Blvd',
    departureTime: '09:00 AM',
    departureDate: '26 Dec 2023',
    arrivalLocation: 'Ocean Drive',
    arrivalTime: '10:45 AM',
    arrivalDate: '26 Dec 2023',
    duration: '1h 45m',
    flightNumber: 'EM-203',
    isNonStop: false,
  },
  {
    id: '2',
    airline: 'Qatar Airways',
    flightClass: 'Economy',
    price: '$40.00',
    departureLocation: 'Apex Square',
    departureTime: '06:00 AM',
    departureDate: '25 Dec 2023',
    arrivalLocation: 'Pristine St.',
    arrivalTime: '06:20 AM',
    arrivalDate: '25 Dec 2023',
    duration: '1h 20m',
    flightNumber: 'AA-89',
    isNonStop: true,
  },
];

export const FLIGHT_DETAILS = [
  {label: 'Date', value: '06 Mar, Mon'},
  {label: 'Flight Number', value: 'AN - 78'},
  {label: 'From', value: 'MEB (Melbourne)'},
  {label: 'To', value: 'MSI (South Aari Atoll)'},
  {label: 'Flight Time (From)', value: '05:10'},
  {label: 'Flight Time (To)', value: '06:30'},
  {label: 'Duration', value: '1 hr 20min'},
  {label: 'Flight Type', value: 'Non Stop'},
];

export const PAYMENT_METHODS = [
  {
    id: 1,
    title: 'Debit/ Credit Card',
    icon: appIcons.masterCard,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/BookAFlight/CardDetails'});
    },
  },
  {
    id: 2,
    title: 'Google Pay',
    icon: appIcons.gpay,
    onPress: () => {
      router.navigate({pathname: '/(tabs)/Home/BookAFlight/CardDetails'});
    },
  },
];
