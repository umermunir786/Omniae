import {Image, Pressable, View} from 'react-native';
import {appIcons} from '@/constants/assets';
import {LEVELS} from '@/constants/constants';
import {useThemeColor} from '@/hooks/useThemeColor';
import {formatDropdownData} from '@/services/helpingMethods';
import {heightPixel, widthPixel} from '@/services/responsive';
import Dropdown from '../basic/Dropdown';
import Text from '../basic/Text';

const SportsSelectionCard = ({
  handleToggleSport,
  handleLevelChange,
  item,
  isSelected,
  selectedLevel,
}: any) => {
  const colors = useThemeColor();
  return (
    <Pressable
      onPress={() => handleToggleSport(item)}
      style={{
        backgroundColor: colors.card,
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 12,
        width: '100%',
      }}>
      <View
        style={{
          width: widthPixel(24),
          height: widthPixel(24),
          borderRadius: widthPixel(12),
          borderWidth: 1,
          borderColor: colors.gray300,
          marginRight: 10,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {isSelected && (
          <Image
            source={appIcons.tick}
            style={{
              width: '70%',
              height: '70%',
            }}
          />
        )}
      </View>
      <Text
        size={18}
        style={{
          flex: 1,
        }}>
        {item}
      </Text>
      <Dropdown
        options={formatDropdownData(LEVELS)}
        disabled={!isSelected}
        selectedValue={selectedLevel}
        onSelect={val => handleLevelChange(item, val)}
        placeholder="Level"
        style={{
          backgroundColor: colors.background,
          width: '40%',
          height: heightPixel(48),
        }}
      />
    </Pressable>
  );
};

export default SportsSelectionCard;
