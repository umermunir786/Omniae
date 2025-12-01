import React from 'react';
import {StyleSheet} from 'react-native';
import {router} from 'expo-router';
import {QuoteCard} from '@/components/complex/QuoteCard';

const BookSuccessQuote = () => {
  setTimeout(() => {
    router.replace({
      pathname: '/(tabs)/Home/BookAFlight/TicketStatus',
      params: {
        ticket: true,
      },
    });
  }, 2000);

  return (
    <QuoteCard
      quote={'Not all those who wander are lost.'}
      author="J.R.R. Tolkien"
    />
  );
};

export default BookSuccessQuote;

const styles = StyleSheet.create({});
