import React, {useState} from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {router} from 'expo-router';
import {
  FlightCard,
  Header,
  Spacer,
  Text,
  TextInput,
  Wrapper,
} from '@/components';
import {appIcons} from '@/constants/assets';
import {FLIGHTS} from '@/constants/constants';

const FlightSearch = () => {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState(''); // ✅ new state

  const handlePressTicket = () => {
    router.navigate('/(tabs)/Home/BookAFlight/TicketDetails');
  };

  // ✅ filter flights by query
  const filteredFlights = FLIGHTS.filter(
    item =>
      item.airline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.departureLocation
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      item.arrivalLocation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.flightNumber.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <Wrapper scrollable={true}>
      <Header canGoBack title="Search Flight" />
      <Spacer height={20} />

      {/* ✅ make input editable and bind searchQuery */}
      <TextInput
        linear
        placeholder="Search Flight"
        rightIcon={appIcons.filter}
        leftIcon={appIcons.magnify}
        value={searchQuery}
        onChangeText={setSearchQuery} // ✅ update state
        rightIconPress={() => {
          router.navigate({
            pathname: '/(tabs)/Home/BookAFlight/FlightFilter',
          });
        }}
      />

      <Spacer height={20} />
      <Text font="medium" size={16}>
        {filteredFlights.length} Results
      </Text>
      <Spacer height={10} />

      <FlatList
        data={filteredFlights} // ✅ show filtered list
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        ItemSeparatorComponent={() => <Spacer height={16} />}
        renderItem={({item}) => (
          <FlightCard
            onPress={handlePressTicket}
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
            isFavorite={favorites.includes(item.id)}
            onFavoritePress={() => {
              setFavorites(
                prev =>
                  prev.includes(item.id)
                    ? prev.filter(favId => favId !== item.id) // remove
                    : [...prev, item.id], // add
              );
            }}
          />
        )}
        contentContainerStyle={{paddingBottom: 40}}
      />
    </Wrapper>
  );
};

export default FlightSearch;

const styles = StyleSheet.create({});
