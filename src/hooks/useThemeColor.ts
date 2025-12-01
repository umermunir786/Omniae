import {colors} from '@/constants/colors';
import {useColorScheme} from '@/hooks/useColorScheme';
import {useThemeStore} from '@/store/slices/themeSlice';

export function useThemeColor() {
  const {theme} = useThemeStore();
  return colors[theme];
}
