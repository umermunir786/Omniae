import React, {useMemo} from 'react';
import {
  Image,
  ImageSourcePropType,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import Button from '@/components/basic/Button';
import Text from '@/components/basic/Text';
import TextInput from '@/components/basic/TextInput';
import {appIcons} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, wp} from '@/services/responsive';

type DetailModalProps = {
  priority?: boolean;
  visible: boolean;
  onClose: () => void;
  image?: ImageSourcePropType;
  imageStyle?: object;
  title?: string;
  description?: string;
  field?: any;
  fieldStyle?: object;
  titleStyle?: object;
  descriptionStyle?: object;
  placeholder?: string;
  variantRed?: boolean;
  primaryButton?: {
    title: string;
    onPress: () => void;
    style?: object;
    textStyle?: object;
  };
  secondaryButton?: {
    title: string;
    onPress: () => void;
    style?: object;
    textStyle?: object;
  };
  fieldValue?: string;
  onChangeTextField?: (text: string) => void;
};

const DetailModal: React.FC<DetailModalProps> = ({
  visible,
  onClose,
  image,
  title,
  field = false,
  description,
  primaryButton,
  secondaryButton,
  variantRed = false,
  imageStyle,
  titleStyle,
  descriptionStyle,
  fieldValue,
  onChangeTextField,
  placeholder,
  priority = false,
}) => {
  const colors = useThemeColor();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <Modal
      visible={visible}
      statusBarTranslucent
      transparent
      animationType="fade">
      <Pressable onPress={onClose} style={styles.overlay}>
        <View style={styles.container}>
          {image && <Image source={image} style={[styles.image, imageStyle]} />}
          {title && (
            <Text
              font="semiBold"
              size={20}
              color={colors.text}
              style={[styles.title, titleStyle]}>
              {title}
            </Text>
          )}
          {description && (
            <Text
              style={{lineHeight: 24}}
              size={16}
              color={colors.gray600}
              style={[styles.description, descriptionStyle]}>
              {description}
            </Text>
          )}
          {field && (
            <>
              <View style={{marginTop: 20}} />
              <TextInput
                placeholder={placeholder || 'Select Member'}
                rightIcon={appIcons.pencil_thick}
                rightIconStyle={{tintColor: colors.theme}}
                editable={true}
                value={fieldValue || ''}
                onChangeText={onChangeTextField}
                rightIconPress={() => {}}
              />
            </>
          )}
          <View style={styles.buttonContainer}>
            {primaryButton && (
              <Button
                onPress={primaryButton.onPress}
                title={primaryButton.title}
                variant="primary"
                style={[
                  styles.button,
                  primaryButton.style,
                  {backgroundColor: priority ? colors.secondary : colors.theme},
                ]}
                titleStyle={[
                  primaryButton.textStyle,
                  {color: priority ? colors.black : colors.white},
                ]}
              />
            )}

            {secondaryButton && (
              <Button
                onPress={secondaryButton.onPress}
                title={secondaryButton.title}
                variant="secondary"
                style={[
                  styles.button,
                  secondaryButton.style,
                  {
                    backgroundColor: variantRed
                      ? colors.redDark
                      : priority
                        ? colors.theme
                        : colors.secondary,
                  },
                ]}
                titleStyle={[
                  secondaryButton.textStyle,
                  {
                    color: variantRed
                      ? colors.white
                      : priority
                        ? colors.white
                        : colors.black,
                  },
                ]}
              />
            )}
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};

export default DetailModal;

const createStyles = (colors: useThemeColor) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: wp(3.5),
    },
    container: {
      backgroundColor: colors.background,
      paddingVertical: hp(3),
      paddingHorizontal: wp(3.5),
      borderRadius: wp(3.5),
      alignItems: 'center',
      width: wp(83),
    },
    image: {
      width: 80,
      height: 80,
      marginBottom: 16,
      // borderRadius: 40,
    },
    title: {
      textAlign: 'center',
      marginBottom: 8,
      lineHeight: 30,
    },
    description: {
      textAlign: 'center',

      marginBottom: hp(3),
    },
    buttonContainer: {
      width: '100%',
      gap: 12,
    },
    button: {
      width: wp(76),
      height: hp(7),
      marginBottom: wp(1),
    },
  });
