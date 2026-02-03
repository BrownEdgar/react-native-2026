import SearchBar from '@/components/Searchbar';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import React from "react";
import { Image, ScrollView, View } from "react-native";

export default function TabIndex() {
  return (
    <View className='flex-1 overflow-hidden bg-primary '>
      <Image
        source={images.bg}
        className='absolute inset-0 w-full h-full z-0'
        resizeMode="cover"
      />
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 10, minHeight: "100%" }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />
        <View className='mt-5 flex-1'>
          <SearchBar placeholder="Search for a movie" />
        </View>
      </ScrollView>
    </View>
  );
}
