import { useFetch } from "../../hooks/useFetch";
// import { useState, useEffect } from "react";
import style from './CurrentPrice.module.scss'

// interface PriceData {
//     data: number;
//     DKK_per_kWh: number;

// }


export function CurrentPrice() {
    // State til at gemme prisdata (array eller null hvis ikke hentet endnu)
    // const [priceData, setPriceData] = useState<PriceData[] | null>(null)
    // Henter nuværende dato i format YYYY-MM-DD og splitter den op i [år, måned, dag]
    const currentDate = new Date().toISOString().split('T')[0].split('-')
    // Henter den nuværende time (0-23)
    const currentHour = new Date().getHours()
    // Custom hook der henter prisdata baseret på dato og prisområde (DK2)
    const priceData: any = useFetch({
        year: currentDate[0],
        month: currentDate[1],
        day: currentDate[2],
        priceClass: 'DK2'
    })


    //BRUG ALDRIG USEEFFECT TIL UDELUKKENDE AT SÆTTE EN STATE, DET SKABER FLERE RERENDER OG LANGSOMMER SIDE 
    // // useEffect kører hver gang prices.data ændrer sig
    // useEffect(() => {
    //     setPriceData(prices.data as PriceData[] | null)
    // }, [prices.data])

    console.log(currentHour)
    // Logger prisen for den aktuelle time (hvis data findes)
    // console.log(priceData && priceData[currentHour].DKK_per_kWh)

    return (
        <div className={style.priceDiv}>
            <div className={style.priceStyle}>
                {/* Viser prisen for den aktuelle time */}

                <p className={style.Price}>{priceData.data && priceData.data[currentHour].DKK_per_kWh} KR</p>
                <p>PR. KWH</p>
            </div>
            <div>
                {/* Viser tidsintervallet for den aktuelle time */}
                <p className={style.hourStyle}>
                    {currentHour}:00 - {currentHour + 1}:00
                </p>
            </div>
        </div>
    )
}