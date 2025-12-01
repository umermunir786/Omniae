import React from 'react';
import {StyleSheet} from 'react-native';
import {router} from 'expo-router';
import {QuoteCard} from '@/components/complex/QuoteCard';
import {useAuthStore} from '@/store';

const Quote = () => {
  const {type} = useAuthStore();

  console.log(type);

  const title =
    type === 'hotel'
      ? 'Twenty years from now you will be more disappointed by the things you didn’t do than by the ones you did do. So throw off the bowlines. Sail away from the safe harbor. Catch the trade winds in your sails. Explore. Dream. Discover.'
      : type === 'package'
        ? 'Not all those who wander are lost.'
        : type === 'activity'
          ? 'Life is either a daring adventure or nothing at all.'
          : type === 'electronics'
            ? 'Life is either a daring adventure or nothing at all.'
            : 'Not all those who wander are lost.';

  const author =
    type === 'hotel'
      ? 'Mark Twain'
      : type === 'package'
        ? 'J.R.R. Tolkien'
        : type === 'activity'
          ? 'Helen Keller'
          : type === 'electronics'
            ? 'Helen Keller'
            : 'J.R.R. Tolkien';
  setTimeout(() => {
    type === 'hotel'
      ? router.replace({
          pathname: '/(tabs)/Home/BookAHotel/BookingInformation',
          params: {
            booked: true,
          },
        })
      : type === 'package'
        ? router.replace({
            pathname: '/(tabs)/Home/BookAPackage/BookingInformation',
            params: {
              booked: true,
            },
          })
        : type === 'activity'
          ? router.replace({
              pathname: '/(tabs)/Home/AddActivities/BookingInformations',
              params: {
                booked: true,
              },
            })
          : type == 'electronics'
            ? router.replace({
                pathname:
                  '/(tabs)/Home/DarwerStack/PurchaseSomethingNew/Checkout',
                params: {
                  booked: true,
                },
              })
            : router.replace({
                pathname: '/(tabs)/Home/BookAFlight/TicketStatus',
                params: {
                  ticket: true,
                },
              });
  }, 2000);

  return <QuoteCard quote={title} author={author} />;
};

export default Quote;

const styles = StyleSheet.create({});
