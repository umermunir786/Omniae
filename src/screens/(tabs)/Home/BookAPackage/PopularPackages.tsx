import React, {useMemo, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {router} from 'expo-router';
import {Header, Spacer, Text, TextInput, Wrapper} from '@/components';
import PackageCard from '@/components/complex/PackageCard';
import {appIcons, appImages} from '@/constants/assets';
import {useThemeColor} from '@/hooks/useThemeColor';

const PopularPackages = () => {
  const colors = useThemeColor();
  const [searchQuery, setSearchQuery] = useState('');

  // Sample data array with 5 packages
  const packagesData = [
    {
      id: 1,
      title: 'Bali Bliss Getaway',
      duration: '3 Days/ 3 Nights',
      price: '$799',
      imageSource: appImages.package,
      features: [
        {icon: appIcons.planeOutline, label: 'Flight'},
        {icon: appIcons.villa, label: 'Beach Villa'},
      ],
    },
    {
      id: 2,
      title: 'Paris Romance Escape',
      duration: '5 Days/ 4 Nights',
      price: '$1199',
      imageSource: appImages.package1,
      features: [
        {icon: appIcons.planeOutline, label: 'Round Trip'},
        {icon: appIcons.villa, label: 'Eiffel View Stay'},
      ],
    },
    {
      id: 3,
      title: 'Dubai Luxe Retreat',
      duration: '5 Days/ 4 Nights',
      price: '$1399',
      imageSource: appImages.package2,
      features: [
        {icon: appIcons.planeOutline, label: 'Emirates Flight'},
        {icon: appIcons.villa, label: '5-Star Hotel'},
      ],
    },
    {
      id: 4,
      title: 'Swiss Alps Adventure',
      duration: '3 Days/ 2 Nights',
      price: '$799',
      imageSource: appImages.package3,
      features: [
        {icon: appIcons.planeOutline, label: 'Flight'},
        {icon: appIcons.villa, label: 'Chalet Stay'},
      ],
    },
    {
      id: 5,
      title: 'Solo Soul Trip – Thailand',
      duration: '6 Days/ 5 Nights',
      price: '$699',
      imageSource: appImages.package4,
      features: [
        {icon: appIcons.planeOutline, label: 'Flight'},
        {icon: appIcons.villa, label: 'Jungle Bungalow'},
      ],
    },
  ];

  // Filter packages based on search query
  const filteredPackages = useMemo(() => {
    if (!searchQuery) {
      return packagesData;
    }
    return packagesData.filter(pkg =>
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery]);

  const renderPackageCard = ({item}) => (
    <PackageCard
      onPress={() => {
        router.navigate({
          pathname: '/(tabs)/Home/BookAPackage/PackageDetails',
          params: {
            id: item.id,
            title: item.title,
            price: item.price,
            duration: item.duration,
          },
        });
      }}
      title={item.title}
      duration={item.duration}
      price={item.price}
      imageSource={item.imageSource}
      features={item.features}
    />
  );

  return (
    <Wrapper keyboardProps={{stickyHeaderIndices: [0]}}>
      <View style={{backgroundColor: colors.background}}>
        <Header canGoBack title={'Book a Package'} />
        <Spacer height={20} />
        <TextInput
          linear
          placeholder="Search package"
          leftIcon={appIcons.magnify}
          editable={true}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Spacer height={20} />

        <Text size={16} font="semiBold" color={colors.primary}>
          {'Popular Packages'}
        </Text>

        <Spacer height={20} />
      </View>
      <FlatList
        data={filteredPackages}
        scrollEnabled={false}
        keyExtractor={item => item.id.toString()}
        renderItem={renderPackageCard}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <Spacer height={15} />}
      />
    </Wrapper>
  );
};

export default PopularPackages;

const styles = StyleSheet.create({});
