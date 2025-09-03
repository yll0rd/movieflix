import React, { useEffect, useState } from 'react';

import { View, Image, FlatList, ActivityIndicator, Text } from 'react-native';
import { images } from "@/constants/images";
import MovieCard from "@/components/MovieCard";
import useFetch from "@/services/useFetch";
import { Movie } from "@/interfaces/interfaces";
import { fetchMovies } from "@/services/api";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import { updateSearchCount } from "@/services/appwrite";

const Search = () => {
    const [searchQuery, setSearchQuery] = useState("")

    const {
        data: movies,
        loading: moviesLoading,
        error: moviesError,
        refetch: loadMovies,
        reset
    } = useFetch<Movie[]>(() => fetchMovies({
        query: searchQuery
    }), false)


    useEffect(() => {
        const timeoutId = setTimeout(async function func() {
            if (searchQuery.trim()) {
                await loadMovies()
            }
            else {
                reset()
            }
        }, 500)

        return () => clearTimeout(timeoutId);
    }, [searchQuery])

    useEffect(() => {
        if (!!movies && movies.length > 0) {
            updateSearchCount(searchQuery.toLowerCase(), movies[0])
        }
    }, [movies])


    return (
        <View className="flex-1 bg-primary">
            <Image
                source={images.bg}
                className=" flex-1 absolute w-full z-0"
            />
            <FlatList
                data={movies ?? []}
                renderItem={({ item }) => (<MovieCard {...item} />)}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                className="px-5"
                columnWrapperStyle={{
                    justifyContent: 'center',
                    gap: 16,
                    marginVertical: 16
                }}
                contentContainerStyle={{ paddingBottom: 100 }}
                ListHeaderComponent={
                    <>
                        <View className="w-full flex-row justify-center mt-20 items-center ">
                            <Image source={icons.logo} alt="logo" className="w-12 h-10" />
                        </View>
                        <View className="my-5">
                            <SearchBar
                                placeholder="Search Movies"
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                            />
                        </View>

                        {moviesLoading && (
                            <ActivityIndicator size="large" color="#0000ff" className="my-3" />
                        )}

                        {moviesError && (
                            <Text className="text-red-500 px-5 my-3">
                                Error {moviesError.message}
                            </Text>
                        )}
                        {!moviesLoading && !moviesError && searchQuery.trim() && (movies ?? []).length > 0 && (
                            <Text className="text-xl text-white font-bold">
                                Search Results for {" "}
                                <Text className="text-accent">{searchQuery}</Text>
                            </Text>
                        )}
                    </>
                }
                ListEmptyComponent={
                    !moviesLoading && !moviesError ? (
                        <View className="mt-10 px-5">
                            <Text className="text-center text-gray-500">
                                {searchQuery.trim() ? "No movies found" : "Search for a movie"}
                            </Text>
                        </View>
                    ) : null
                }
            />

        </View>
    );
};

export default Search;
