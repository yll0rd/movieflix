import { icons } from '@/constants/icons';
import React from 'react';

import { Text, View, Image } from 'react-native';

const Saved = () => {
    return (
        <View className="flex-1 bg-primary px-10">
            <View className="justify-center items-center flex-1 flex-col gap-5">
                <Image source={icons.save} className="size-10" tintColor="#fff" />
                <Text className="text-gray-500 text-base">Saved Movies</Text>
            </View>
        </View>
    );
};

export default Saved;
