import React from 'react';

import {Image, Text, Touchable, TouchableOpacity, View} from 'react-native';
import {Movie} from "@/interfaces/interfaces";
import {Link} from "expo-router";
import {icons} from "@/constants/icons";

const MovieCard = (movie: Movie) => {
    const { id, title, poster_path, release_date, vote_average } = movie;
    return (
        <Link href={`/movies/${id}`} asChild>
            <TouchableOpacity className="w-[30%]">
                <Image
                    source={{
                        uri: poster_path ?
                            `https://image.tmdb.org/t/p/original/${poster_path}` :
                            `https://placehold.co/600x400/1a1a1a/ffffff.png`,
                    }}
                    className="w-full rounded-lg h-52"
                    resizeMode="cover"
                />
                <Text className="text-sm font-bold text-white mt-2" numberOfLines={1} >{title}</Text>

                <View className="flex-row items-center justify-start gap-x-1">
                    <Image source={icons.star} className="size-4" />
                    <Text className="text-xs text-white font-bold uppercase">{Math.round(vote_average / 2)}</Text>
                </View>
                <View className="flex-row items-center justify-between">
                    <Text className="text-xs text-light-300 font-medium mt-1">
                        {release_date.split('-')[0]}
                    </Text>
                    {/*<Text className="text-xs text-light-300 font-medium uppercase">Movie</Text>*/}
                </View>
            </TouchableOpacity>

        </Link>
    );
};

export default MovieCard;
