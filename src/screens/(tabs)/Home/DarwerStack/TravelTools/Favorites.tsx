import React, {useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {date} from 'yup';
import {
  CustomTopTabs,
  FlightCard,
  Header,
  Spacer,
  Text,
  Wrapper,
} from '@/components';
import CustomCard from '@/components/complex/CustomCard';
import FavoriteCard from '@/components/complex/FavoriteCard';
import {appIcons, appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {KeyExtractor} from '@/services/helpingMethods';

const tabs = [
  {label: 'Book Stay', value: 'Book Stay'},
  {label: 'Book Flight', value: 'Book Flight'},
];

export const FLIGHTS = [
  {
    id: '1',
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
    isFavorite: true,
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
    isFavorite: true,
  },
  {
    id: '3',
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
    isFavorite: true,
  },
  {
    id: '4',
    airline: 'Qatar Airways',
    flightClass: 'Economy',
    price: '$40.00',
    isFavorite: true,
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
const hotelData = [
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectet',
    price: '$547 night',
    icon: appImages.hotel1,
    onPress: () => console.log('Profile Pressed'),
    date: '06 Mar, Mon',
    location: '3-BR Earyth Shelter Restaurants 1',
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectet...',
    price: '$547 night',
    icon: appImages.hotel2,
    onPress: () => console.log('Notifications Pressed'),
    date: '06 Mar, Mon',
    location: '3-BR Earyth Shelter Restaurants 1',
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.hotel1,
    onPress: () => console.log('Settings Pressed'),
    date: '06 Mar, Mon',
    location: '3-BR Earyth Shelter Restaurants 1',
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.hotel2,
    onPress: () => console.log('Help Pressed'),
    date: '06 Mar, Mon',
    location: '3-BR Earyth Shelter Restaurants 1',
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.hotel1,
    onPress: () => console.log('Help Pressed'),
    date: '06 Mar, Mon',
    location: '3-BR Earyth Shelter Restaurants 1',
  },
  {
    title: 'Muradabad, India',
    subTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    price: '$547 night',
    icon: appImages.hotel2,
    onPress: () => console.log('Help Pressed'),
    date: '06 Mar, Mon',
    location: '3-BR Earyth Shelter Restaurants 1',
  },
];
const Favorites = () => {
  const colors = useThemeColor();

  const [activeTab, setActiveTab] = useState<string>('Book Stay');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const handlePressTicket = (flightItem: any) => {
    {
    }
  };

  // Render function for flight items
  const renderFlightItem = ({item}: {item: any}) => (
    <FlightCard
      containerStyle={{backgroundColor: colors.card}}
      onPress={() => handlePressTicket(item)}
      airline={item.airline}
      airlineLogo={appIcons.qatar}
      flightClass={item.flightClass}
      price={item.price}
      departureLocation={item.departureLocation}
      departureTime={item.departureTime}
      departureDate={item.departureDate}
      arrivalLocation={item.arrivalLocation}
      arrivalTime={item.arrivalTime}
      arrivalDate={item.arrivalDate}
      duration={item.duration}
      flightNumber={item.flightNumber}
      isNonStop={item.isNonStop}
      isFavorite={favorites.has(item.id)} // ✅ check by id
      onFavoritePress={() => {
        setFavorites(prev => {
          const newSet = new Set(prev);
          if (newSet.has(item.id)) {
            newSet.delete(item.id);
          } else {
            newSet.add(item.id);
          }
          return newSet;
        });
      }}
    />
  );

  const renderHotelItem = ({item, index}: {item: any; index: number}) => (
    <FavoriteCard
      key={index}
      item={item}
      onPress={() => {
        {
        }
      }}
      index={index}
    />
  );

  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <Header canGoBack title={'Favorites'} />

      <Spacer height={20} />

      <CustomTopTabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={value => setActiveTab(value)}
      />

      <Spacer height={20} />

      {/* Render all flights using FlatList */}
      {activeTab === 'Book Flight' ? (
        <FlatList
          data={FLIGHTS}
          keyExtractor={item => item.id}
          renderItem={renderFlightItem}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <Spacer height={15} />}
        />
      ) : (
        <FlatList
          data={hotelData}
          keyExtractor={KeyExtractor}
          renderItem={renderHotelItem}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <Spacer height={15} />}
        />
      )}
    </Wrapper>
  );
};

export default Favorites;

const styles = StyleSheet.create({});
