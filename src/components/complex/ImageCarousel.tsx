import React, {useEffect, useRef, useState} from 'react';
import {
  Dimensions,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {useThemeColor} from '@/hooks/useThemeColor';
import {hp, widthPixel} from '@/services/responsive';

interface ImageCarouselProps {
  images: any[];
  autoSlide?: boolean;
  autoSlideInterval?: number;
  style?: any;
  imageStyle?: any;
  dotStyle?: any;
  activeDotStyle?: any;
  showDots?: boolean;
}

const {width: screenWidth} = Dimensions.get('window');

const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images,
  autoSlide = true,
  autoSlideInterval = 2000,
  style,
  imageStyle,
  dotStyle,
  activeDotStyle,
  showDots = true,
}) => {
  const colors = useThemeColor();
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const resetAutoSlide = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (autoSlide && images.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex(prevIndex => {
          const nextIndex = (prevIndex + 1) % images.length;
          scrollViewRef.current?.scrollTo({
            x: nextIndex * screenWidth,
            animated: true,
          });
          return nextIndex;
        });
      }, autoSlideInterval);
    }
  };

  useEffect(() => {
    resetAutoSlide();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoSlide, autoSlideInterval, images.length]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / screenWidth);
    setCurrentIndex(index);
  };

  const onScrollBeginDrag = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const onScrollEndDrag = () => {
    resetAutoSlide();
  };

  const renderDots = () => {
    if (!showDots || images.length <= 1) return null;

    return (
      <View style={styles.dotsContainer}>
        {images.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor:
                  index === currentIndex ? colors.primary : colors.gray300,
              },
              dotStyle,
              index === currentIndex && activeDotStyle,
            ]}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={[styles.container, style]}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        onScrollBeginDrag={onScrollBeginDrag}
        onScrollEndDrag={onScrollEndDrag}
        scrollEventThrottle={16}
        style={styles.scrollView}>
        {images.map((image, index) => (
          <View key={index} style={styles.imageContainer}>
            <Image
              source={image}
              style={[styles.image, imageStyle]}
              resizeMode="contain"
            />
          </View>
        ))}
      </ScrollView>
      {renderDots()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  scrollView: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  imageContainer: {
    width: screenWidth,
    paddingHorizontal: 0,
  },
  image: {
    width: '100%',
    height: hp(23),
    borderRadius: 10,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: hp(2),
    left: 0,
    right: 0,
  },
  dot: {
    width: widthPixel(12),
    height: widthPixel(12),
    borderRadius: widthPixel(6),
    marginHorizontal: widthPixel(4),
  },
});

export default ImageCarousel;
