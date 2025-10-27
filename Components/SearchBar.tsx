// import { View, Text, Image, TextInput } from 'react-native'
// import React from 'react'
// // import { images } from '@/constants/images'
// import { icons } from '@/constants/icons'

// interface Props {
//     placeholder: string;
//     onPress?: () => void ;  //Void Meaning nothing, we used it with if statment either that or nothingggg
// }

// const SearchBar = ({placeholder, onPress}: Props) => {
//   return (
//     <View className='flex-row items-center bg-dark-200 rounded-full px-5 py-4'>
//         <Image source={icons.search} className='size-5' 
//         resizeMode='contain' tintColor="#ab8bff" />
//         <TextInput 
//         onPress={onPress}
//         placeholder={placeholder}
//         value=''
//         onChangeText={() => {}}
//         placeholderTextColor={"#a8b5db"}
//         className='flex-1 ml-2 text-white'
//         />
//       {/* <Text>SearchBar</Text> */}

//     </View>
//   )
// }

// export default SearchBar

import { Image, TextInput, Pressable } from "react-native";
import React from "react";
import { icons } from "@/constants/icons";

interface Props {
  placeholder: string;
  onPress?: () => void;
  value?: string;
  onChangeText?: (text: string) => void
}

const SearchBar = ({ placeholder, onPress, value, onChangeText }: Props) => {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center bg-dark-200 rounded-full px-5 py-4"
    >
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor="#ab8bff"
      />
      <TextInput
        editable={!onPress} // if onPress exists, make it read-only
        onPress={onPress}
        // editable={!onPress} // if onPress exists, make it read-only
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#a8b5db"
        className="flex-1 ml-2 text-white"
      />
    </Pressable>
  );
};

export default SearchBar;
