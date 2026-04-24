import { useEffect, useState } from 'react'
import { fetchApi } from '../utils/fetch/Fetct';

interface PriceFetchVars {
    year: string;
    month: string;
    day: string;
    priceClass: string;
}

export function useFetch<T>(
    { year, month, day, priceClass }: PriceFetchVars
) {

    //UseState er en måde at opbevare og opdaterer data på.
    const [data, setData] = useState<T>()                   
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>()

    useEffect(() => {
        async function fetchData() {
            setIsLoading(true)

            try {
                const res = await fetchApi({
                    endpoint: `/api/elpriserligenu/prices/${year}/${month}-${day}_${priceClass}.json`,   //Går igennem proxy
                    method: 'GET',
                    body: "",                     //Tom fordi GET request
                    token: ""                     //Inge auth nødvendig
                });
                setData(res.data)
                setIsLoading(false)
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message)
                    console.error('Fetch failed: ', error)
                } else throw error
            }
        }
        fetchData()
    }, [year, month, day, priceClass])

    return { data, isLoading, error }



}