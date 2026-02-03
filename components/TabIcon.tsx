import { images } from '@/constants/images';
import React from 'react';
import { Image, ImageBackground, ImageSourcePropType, Text, View } from 'react-native';

export type TabIconProps = {
  focused: boolean;
  icon: ImageSourcePropType;
  title: string;
};

export default function TabIcon({ focused, icon, title }: TabIconProps) {
  const containerClassName = 'items-center justify-center gap-1.5 w-full flex flex-1 min-w-[100px] overflow-hidden rounded-full flex-row min-h-11 mt-4';
  if (focused) {
    return (
      <ImageBackground source={images.highlight} className={containerClassName}>
        <Image source={icon} className='size-5' tintColor='#151312' resizeMode='contain' />
        <Text className='text-secondary test-base font-semibold'>{title}</Text>
      </ImageBackground>
    );
  }

  return (
    <View className={containerClassName}>
      <Image source={icon} className='size-5' tintColor='#A5B5DB' resizeMode='contain' />
    </View>
  );
}
