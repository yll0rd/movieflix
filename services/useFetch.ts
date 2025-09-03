import {useEffect, useState} from "react";
import {Alert} from "react-native";

const useFetch = <T>(fetchFunction: () => Promise<T>, autoFetch=true) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null)

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);
            const result = await fetchFunction();
            setData(result);
        } catch (err) {
            setError(err instanceof Error ? err : new Error("An error occurred."));
            Alert.alert(`Error fetching data`);
        } finally {
            setLoading(false);
        }
    }

    const reset = () => {
        setData(null);
        setLoading(false);
        setError(null);
    }

    useEffect(() => {
        if (autoFetch) {
            fetchData();
        }
    }, [])



    return { data, loading, error, refetch: fetchData, reset }
}

export default useFetch;