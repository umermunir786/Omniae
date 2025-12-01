import {useEffect, useState} from 'react';
import * as Font from 'expo-font';

export const useFonts = () => {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    const loadFonts = async () => {
      await Font.loadAsync({
        'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
        'Poppins-Medium': require('../assets/fonts/Poppins-Medium.ttf'),
        'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
        'Poppins-SemiBold': require('../assets/fonts/Poppins-SemiBold.ttf'),
        'Poppins-Thin': require('../assets/fonts/Poppins-Thin.ttf'),
        'Proxima-Regular': require('../assets/fonts/proximanova-regular.ttf'),
        'Proxima-Bold': require('../assets/fonts/proximanova-bold.ttf'),
        'Proxima-SemiBold': require('../assets/fonts/proximanova-semibold.ttf'),
        'Proxima-Medium': require('../assets/fonts/proximanova-medium.ttf'),
        'Proxima-Thin': require('../assets/fonts/proximanova-thin.ttf'),
        'Proxima-Light': require('../assets/fonts/proximanova-light.ttf'),
        'Proxima-ExtraBold': require('../assets/fonts/proximanova-extrabold.ttf'),
      });
      setFontsLoaded(true);
    };

    loadFonts();
  }, []);

  return fontsLoaded;
};
