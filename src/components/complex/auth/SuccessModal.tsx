import React from 'react';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Spacer from '@/components/basic/Spacer';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {fontPixel, widthPixel} from '@/services/responsive';

type SuccessModalProps = {
  visible: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
};

const SuccessModal: React.FC<SuccessModalProps> = ({
  visible,
  onClose,
  title = 'New Password Created',
  message = 'Lorem ipsum dolor sit amet, consectetur adiposcing elit, sed do eiusmod tempor incididunt ut labore',
}) => {
  const colors = useThemeColor();
  return (
    <Modal
      visible={visible}
      statusBarTranslucent
      transparent
      animationType="fade">
      <Pressable onPress={onClose} style={styles.overlay}>
        <View style={styles.container(colors)}>
          <Spacer height={10} />
          <Image source={appIcons.SuccessIcon} style={styles.icon} />
          <Spacer height={10} />
          <Text style={[styles.title, {color: colors.text}]}>{title}</Text>
          <Spacer height={10} />
          <Text style={[styles.message, {color: colors.text}]}>{message}</Text>
        </View>
      </Pressable>
    </Modal>
  );
};

export default SuccessModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: (colors: useThemeColor) => ({
    backgroundColor: colors.background,
    padding: 20,
    borderRadius: 25,
    alignItems: 'center',
    width: '80%',
  }),
  title: {
    fontSize: fontPixel(20),
    textAlign: 'center',
    fontFamily: 'Poppins-SemiBold',
  },
  message: {
    fontSize: fontPixel(16),
    fontFamily: 'Poppins-Thin',
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 24,
  },
  icon: {
    width: widthPixel(74),
    height: widthPixel(74),
    marginBottom: 10,
  },
});
