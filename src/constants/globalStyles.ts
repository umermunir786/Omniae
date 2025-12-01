import {StyleSheet} from 'react-native';
import {heightPixel} from '@/services/responsive';
import {ThemeColors} from './colors';

export const globalStyles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  flexGrow: {
    flexGrow: 1,
  },
  flexShrink: {
    flexShrink: 1,
  },
  flexBasis: {
    flexBasis: 1,
  },
  flexDirectionRow: {
    flexDirection: 'row',
  },
  flexDirectionColumn: {
    flexDirection: 'column',
  },
  justifyContentCenter: {
    justifyContent: 'center',
  },
  justifyContentSpaceBetween: {
    justifyContent: 'space-between',
  },
  justifyContentSpaceAround: {
    justifyContent: 'space-around',
  },
  justifyContentFlexEnd: {
    justifyContent: 'flex-end',
  },
  justifyContentFlexStart: {
    justifyContent: 'flex-start',
  },
  alignItemsCenter: {
    alignItems: 'center',
  },
  alignItemsFlexEnd: {
    alignItems: 'flex-end',
  },
  alignItemsFlexStart: {
    alignItems: 'flex-start',
  },
  alignSelfCenter: {
    alignSelf: 'center',
  },
  alignSelfFlexEnd: {
    alignSelf: 'flex-end',
  },
  alignSelfFlexStart: {
    alignSelf: 'flex-start',
  },
  alignSelfAuto: {
    alignSelf: 'auto',
  },
  alignSelfStretch: {
    alignSelf: 'stretch',
  },
  alignSelfBaseline: {
    alignSelf: 'baseline',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  spacer: {
    height: 1,
    marginVertical: heightPixel(10),
    backgroundColor: '#E2E2E2',
  },
});

export const getThemedGlobalStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    spacer: {
      height: 1,
      marginVertical: heightPixel(10),
      backgroundColor: colors.border1,
    },
  });
