import React, {useEffect, useRef, useState} from 'react';
import {Animated, StyleSheet, TouchableOpacity, View} from 'react-native';
import {widthPixel, wp} from '@/services/responsive';
import Text from './Text';

interface ToggleSwitchProps {
  labelOn?: string;
  labelOff?: string;
  isOn?: boolean;
  onToggle?: (value: boolean) => void;
  activeColor?: string;
  inactiveColor?: string;
  width?: number;
  height?: number;
  containerStyle?: any;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  labelOn = 'Show',
  labelOff = 'Hide',
  isOn = false,
  onToggle,
  activeColor = '#4CAF50',
  inactiveColor = '#E0E0E0',
  width = widthPixel(75),
  height = widthPixel(30),
  containerStyle,
}) => {
  const [toggled, setToggled] = useState(isOn);
  const circleSize = height - 8; // leave equal padding

  // max translate should stop before hitting container edge
  const maxTranslate = width - height;

  const translateX = useRef(
    new Animated.Value(isOn ? maxTranslate : 0),
  ).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: toggled ? maxTranslate : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [toggled, width, height]);

  const handlePress = () => {
    setToggled(!toggled);
    onToggle?.(!toggled);
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <View
        style={[
          styles.container,
          containerStyle,
          {
            width,
            height,
            borderRadius: height / 2,
            backgroundColor: toggled ? activeColor : inactiveColor,
          },
        ]}>
        <Text
          size={10}
          style={[
            styles.text,
            toggled
              ? {left: height / 3, color: 'white', textAlign: 'left'}
              : {right: height / 3, color: '#A4A4A4', textAlign: 'right'},
          ]}>
          {toggled ? labelOn : labelOff}
        </Text>
        <Animated.View
          style={[
            styles.circle,
            {
              width: circleSize,
              height: circleSize,
              borderRadius: circleSize / 2,
              transform: [{translateX}],
            },
          ]}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp(0.3),
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  text: {
    position: 'absolute',
    zIndex: 1,
  },
  circle: {
    backgroundColor: 'white',
    position: 'absolute',
    top: 4,
    left: 4,
  },
});

export default ToggleSwitch;
