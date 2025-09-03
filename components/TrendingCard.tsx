import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import MaskedView from '@react-native-masked-view/masked-view';
import React from 'react'
import { TrendingMovie } from '@/interfaces/interfaces';
import { Link } from 'expo-router';
import { images } from '@/constants/images';

const TrendingCard = ({ movie, index }: { movie: TrendingMovie; index: number }) => {
    const { movie_id, poster_url, title, count } = movie;
    return (
        <Link href={`/movies/${movie.movie_id}`} asChild>
            <TouchableOpacity className='w-32 relative pl-5'>
                <Image
                    source={{ uri: poster_url }}
                    className='w-32 h-48 rounded-lg'
                    resizeMode='cover'
                />
                <View className='absolute bottom-9 -left-3 px-2 py-1 rounded-4'>
                    <MaskedView
                        maskElement={
                            <Text className='text-white text-6xl font-bold'>{index + 1}</Text>
                        }
                    >
                        <Image
                            source={images.rankingGradient}
                            className='size-14'
                            resizeMode='cover'
                        />
                    </MaskedView>
                </View>
                <Text className="text-sm font-bold mt-2 text-light-200" numberOfLines={2}>{title}</Text>
            </TouchableOpacity>

        </Link>
    )
}

export default TrendingCard;