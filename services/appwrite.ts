import { Movie, TrendingMovie } from "@/interfaces/interfaces";
import { Client, ID, Query, TablesDB } from "react-native-appwrite";

const APPWRITE_PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;
const DATABASE_ID = process.env.EXPO_PUBLIC_DB_ID!;
const APPWRITE_ENDPOINT = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!;
const METRICS_TABLE_NAME = process.env.EXPO_PUBLIC_APPWRITE_METRICS_TABLE!;

const client = new Client()
    .setEndpoint(APPWRITE_ENDPOINT)
    .setProject(APPWRITE_PROJECT_ID)

const tablesDB = new TablesDB(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
    try {
        const existingMovie = await tablesDB.listRows({
            databaseId: DATABASE_ID,
            tableId: METRICS_TABLE_NAME,
            queries: [
                Query.equal('movie_id', movie.id),
                Query.limit(1)
            ]
        });
        const doesMovieExist = existingMovie.rows.length > 0;
        const queryField = doesMovieExist ? 'movie_id' : 'searchTerm';
        const queryValue = doesMovieExist ? movie.id : query;

        const result = await tablesDB.listRows({
            databaseId: DATABASE_ID,
            tableId: METRICS_TABLE_NAME,
            queries: [
                Query.equal(queryField, queryValue),
                Query.limit(1)
            ]
        });

        if (result.rows.length > 0) {
            const existingMetric = result.rows[0];

            await tablesDB.updateRow({
                databaseId: DATABASE_ID,
                tableId: METRICS_TABLE_NAME,
                rowId: existingMetric.$id,
                data: {
                    count: existingMetric.count + 1,
                }
            })
        } else {
            await tablesDB.createRow({
                databaseId: DATABASE_ID,
                tableId: METRICS_TABLE_NAME,
                rowId: ID.unique(),
                data: {
                    searchTerm: query,
                    movie_id: movie.id,
                    poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                    count: 1,
                    title: movie.title
                }
            })
        }
        console.log(result)
    }
    catch (error) {
        console.log(error);
        throw error;
    }

    // check if a record of that search has already been stored
    // if a document is found, increment the count field
}

export const getTrendingMovies = async (): Promise<TrendingMovie[]> => {
    try {
        const result = await tablesDB.listRows({
            databaseId: DATABASE_ID,
            tableId: METRICS_TABLE_NAME,
            queries: [
                Query.limit(5),
                Query.orderDesc('count')
            ]
        })

        return result.rows as unknown as TrendingMovie[];

    } catch (err) {
        console.error(err);

        return []
    }
}