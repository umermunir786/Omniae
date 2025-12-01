import React from 'react';
import {StyleSheet} from 'react-native';
import {Drawer} from 'expo-router/drawer';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import CustomDrawerContent from '@/components/complex/CustomDrawerContent';
import {useThemeColor} from '@/hooks/useThemeColor';
import {widthPixel, wp} from '@/services/responsive';

const DrawerStackLayout = () => {
  const colors = useThemeColor();

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <Drawer
        drawerContent={props => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerShown: false,
          drawerStyle: {
            backgroundColor: colors.background,
            width: widthPixel(280),
            paddingTop: wp(3),
          },
          drawerType: 'front',
          overlayColor: 'rgba(0,0,0,0.5)',
        }}
        initialRouteName="Home">
        <Drawer.Screen
          name="Home"
          options={{
            drawerLabel: 'Home',
            title: 'Home',
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
};

export default DrawerStackLayout;

const styles = StyleSheet.create({});
