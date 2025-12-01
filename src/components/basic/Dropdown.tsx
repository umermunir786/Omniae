import React, {useState} from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';
import {heightPixel} from '@/services/responsive';
import Text from './Text';

interface Option {
  label: string;
  value: string;
}

interface CustomDropdownProps {
  options: Option[];
  placeholder?: string;
  selectedValue?: string;
  onSelect: (value: string) => void;
  leftIcon?: React.ReactNode;
  style?: ViewStyle;
  disabled?: boolean;
}

const Dropdown: React.FC<CustomDropdownProps> = ({
  options,
  placeholder = 'Select',
  selectedValue,
  onSelect,
  leftIcon,
  style,
  disabled,
}) => {
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const [modalVisible, setModalVisible] = useState(false);

  const selectedLabel = options.find(opt => opt.value === selectedValue)?.label;

  return (
    <>
      <TouchableOpacity
        style={[styles.dropdown, style]}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.8}
        disabled={disabled}>
        <View style={styles.leftSection}>
          {leftIcon && leftIcon}
          <Text size={16} color={selectedLabel ? colors.text : colors.gray500}>
            {selectedLabel || placeholder}
          </Text>
        </View>
        <Ionicons name="chevron-down" size={20} color={colors.gray500} />
      </TouchableOpacity>

      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}>
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={options}
              keyExtractor={item => item.value}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => {
                    onSelect(item.value);
                    setModalVisible(false);
                  }}>
                  <Text size={16}>{item.label}</Text>
                </TouchableOpacity>
              )}
              ListEmptyComponent={() => (
                <Text size={16} style={{alignSelf: 'center'}}>
                  No options available
                </Text>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

export default Dropdown;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    dropdown: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      height: heightPixel(50),
      paddingHorizontal: 16,
      borderRadius: 10,
      justifyContent: 'space-between',
      width: '100%',
    },
    leftSection: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.3)',
    },
    modalContent: {
      marginHorizontal: 32,
      backgroundColor: colors.background,
      borderRadius: 10,
      paddingVertical: 10,
      maxHeight: 300,
    },
    option: {
      paddingVertical: 12,
      paddingHorizontal: 20,
    },
  });
