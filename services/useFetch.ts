//  fetchFunction could be fetch Movies or fetch movie details etccccc,
// whatever it is we will we're gonna pass it into this use fetch call

import { useEffect, useState } from "react"

// useFetch(fetchMovies)

const useFetch = <T>(fetchFunction: () => Promise<T>, autoFetch = true) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<Error | null>(null)

    const fetchData = async () => {
        try{
            setLoading(true);
            setError(null)

            const result = await fetchFunction();

            setData(result)
        }
        catch (err){
            // @ts-ignore
            setError(err instanceof Error ? err : new Error('An Error Occurred'))
        }
        finally{
            setLoading(false)
        }
    }

    const reset = () => {
        setData(null);
        setLoading(false);
        setError(null)
    }

    // UseEffect is used once you want to do something at the start of your component load
    useEffect(() => {
        if(autoFetch) {
            fetchData();
        }
    }, []);

    return {data, loading, error, refetch: fetchData, reset }
}


export default useFetch