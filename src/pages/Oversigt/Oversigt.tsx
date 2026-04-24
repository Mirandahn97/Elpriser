// import { Header } from "../../components/Header/Header"
import { useFetch } from "../../hooks/useFetch"
import { Gear } from "../../components/Gear/Gear"
import style from './Oversigt.module.scss'
import { CirclePrice } from "../../components/CirclePrice/CirclePrice"

interface priceDataType {
    DKK_per_kWh: number
    EUR_per_kWh: number
    EXR: number
    time_end: string
    time_start: string
}

export function Oversigt() {
    // State til at gemme prisdata (array eller null hvis ikke hentet endnu)
    // const [priceData, setPriceData] = useState<PriceData[] | null>(null)


    // Henter nuværende dato i format YYYY-MM-DD og splitter den op i [år, måned, dag]
    const currentDate = new Date().toISOString().split('T')[0].split('-')

    // Henter den nuværende time (0-23)
    // const currentHour = new Date().getHours()


    // Custom hook der henter prisdata baseret på dato og prisområde (DK2)
    const priceData: any = useFetch({
        year: currentDate[0],
        month: currentDate[1],
        day: currentDate[2],
        priceClass: 'DK2'

    })
    console.log(priceData);
    let low
    let high

    if (priceData && priceData.data) {
        const clone = [...priceData?.data]
        const sorted = clone?.sort((a, b) => a.DKK_per_kWh - b.DKK_per_kWh)
        low = sorted[0]
        high = sorted[sorted.length - 1]
        console.log(sorted);
    }


    return (
        <>
            <div className={style.desktopGearDiv}>
                <Gear></Gear>
            </div>
            {/* <Header></Header> */}
            <h1>OVERSIGT</h1>
            <div className={style.CirclePriceStyle}>
            <CirclePrice price={low?.DKK_per_kWh} priceDesc={"LAVESTE PRIS"}></CirclePrice>
            <CirclePrice price={high?.DKK_per_kWh} priceDesc={"HØJESTE PRIS"}></CirclePrice>
            </div>
            {priceData?.data?.map((item: priceDataType) => {
                return (
                    <>
                        <div className={style.containerStyle}>
                            <p className={style.timeStyle}>kl. {item.time_start.slice(11, 16)}</p>
                            <p className={style.priceStyle}>{item.DKK_per_kWh}</p>
                        </div>
                    </>
                )
            })}
        </>
    )
}