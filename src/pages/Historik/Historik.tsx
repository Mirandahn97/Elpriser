// import { Header } from "../../components/Header/Header"
import { Input } from "../../components/Input/Input"
import { useFetch } from "../../hooks/useFetch"
import { Gear } from "../../components/Gear/Gear"
import style from '../Oversigt/Oversigt.module.scss'

interface priceDataType {
    DKK_per_kWh: number
    EUR_per_kWh: number
    EXR: number
    time_end: string
    time_start: string
}

export function Historik() {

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

    return (
        <>
            <div className={style.desktopGearDiv}>
                <Gear></Gear>
            </div>
            {/* <Header></Header> */}
            <h1>HISTORIK</h1>
            <Input type='date'></Input>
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