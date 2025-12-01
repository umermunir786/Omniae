import React, {useMemo, useState} from 'react';
import {Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import {CalendarList} from 'react-native-calendars';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {ThemeColors} from '@/constants/colors';
import {useThemeColor} from '@/hooks/useThemeColor';
import Text from '../../basic/Text';

interface InfiniteScrollCalenderProps {
  visible?: boolean;
  onClose?: () => void;
  onConfirm?: (range: {
    startDate: string | null;
    endDate: string | null;
  }) => void;
  onCancel?: () => void;
  minDate?: string;
  maxDate?: string;
  pastScrollRange?: number;
  futureScrollRange?: number;
  theme?: any;
  confirmLabel?: string;
  cancelLabel?: string;
  /** ✅ NEW PROP — choose between single or range selection */
  singleSelection?: boolean;
}

const InfiniteScrollCalender: React.FC<InfiniteScrollCalenderProps> = ({
  visible = false,
  onClose,
  onConfirm,
  onCancel,
  minDate,
  maxDate,
  pastScrollRange = 0,
  futureScrollRange = 12,
  theme,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  singleSelection = false, // ✅ Default = multiple range
}) => {
  const colors = useThemeColor();
  const {top, bottom} = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);

  const today = new Date();

  const computedMinDate =
    minDate ??
    new Date(
      today.getFullYear(),
      today.getMonth() - pastScrollRange,
      today.getDate(),
    )
      .toISOString()
      .split('T')[0];

  const computedMaxDate =
    maxDate ??
    new Date(
      today.getFullYear(),
      today.getMonth() + futureScrollRange,
      today.getDate(),
    )
      .toISOString()
      .split('T')[0];

  // ✅ Handle date press
  const handleDayPress = (day: any) => {
    const date = day.dateString;

    if (singleSelection) {
      // ✅ Single-date selection
      setStartDate(date);
      setEndDate(null);
      return;
    }

    // ✅ Range (start + end) selection
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (new Date(date) < new Date(startDate)) {
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
    }
  };

  // ✅ Marked dates (single or range)
  const getMarkedDates = () => {
    let marked: Record<string, any> = {};

    if (singleSelection) {
      if (startDate) {
        marked[startDate] = {
          selected: true,
          selectedColor: colors.secondary,
          selectedTextColor: colors.white,
        };
      }
      return marked;
    }

    // Range marking
    if (startDate) {
      marked[startDate] = {
        startingDay: true,
        color: colors.secondary,
        textColor: colors.white,
      };
    }

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      let current = new Date(start);

      while (current <= end) {
        const dateStr = current.toISOString().split('T')[0];
        marked[dateStr] = {
          color: colors.secondary,
          textColor: colors.white,
        };
        current.setDate(current.getDate() + 1);
      }

      marked[startDate] = {
        startingDay: true,
        color: colors.secondary,
        textColor: colors.white,
      };
      marked[endDate] = {
        endingDay: true,
        color: colors.secondary,
        textColor: colors.white,
      };
    }

    return marked;
  };

  const markedDates = getMarkedDates();

  const handleConfirm = () => {
    onConfirm?.({startDate, endDate});
    onClose?.();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
      presentationStyle="fullScreen">
      <View
        style={[
          styles.container,
          {
            backgroundColor: colors.background,
            paddingTop: top,
            paddingBottom: bottom,
          },
        ]}>
        <View style={styles.header}>
          <Text font="semiBold" style={[styles.title, {color: colors.text}]}>
            {singleSelection ? 'Select Date' : 'Select Dates'}
          </Text>
        </View>

        <View style={styles.body}>
          <CalendarList
            markingType={singleSelection ? 'simple' : 'period'}
            markedDates={markedDates}
            minDate={computedMinDate}
            maxDate={computedMaxDate}
            pastScrollRange={pastScrollRange}
            futureScrollRange={futureScrollRange}
            onDayPress={handleDayPress}
            scrollEnabled
            showScrollIndicator
            theme={{
              calendarBackground: colors.background,
              dayTextColor: colors.text,
              monthTextColor: colors.text,
              selectedDayTextColor: colors.white,
              textDisabledColor: colors.field1,
              todayTextColor: colors.primary,
              ...(theme || {}),
            }}
          />
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            onPress={() => {
              onCancel?.();
              onClose?.();
            }}
            style={[styles.actionBtn, styles.secondaryBtn]}>
            <Text font="semiBold" color={colors.black}>
              {cancelLabel}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            disabled={singleSelection ? !startDate : !startDate || !endDate}
            onPress={handleConfirm}
            style={[
              styles.actionBtn,
              {
                backgroundColor:
                  (singleSelection && startDate) ||
                  (!singleSelection && startDate && endDate)
                    ? colors.primary
                    : colors.field1,
              },
            ]}>
            <Text font="semiBold" color={colors.white}>
              {confirmLabel}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {flex: 1},
    header: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 12,
    },
    title: {fontSize: 18, fontWeight: '600'},
    body: {flex: 1},
    footer: {
      flexDirection: 'row',
      gap: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    actionBtn: {
      flex: 1,
      paddingVertical: 12,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    secondaryBtn: {
      backgroundColor: colors.secondary,
    },
  });

export default InfiniteScrollCalender;
