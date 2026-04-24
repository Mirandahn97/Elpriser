// import { Header } from "../../components/Header/Header"
import { CurrentPrice } from "../../components/CurrentPrice/CurrentPrice.tsx"
import { Oversigt } from "../Oversigt/Oversigt.tsx"
import { Historik } from "../Historik/Historik.tsx"
import { Gear } from "../../components/Gear/Gear.tsx"
import style from './LigeNu.module.scss'

export function LigeNu() {

    return (
        <>
            <div className={style.mobileDisplay}>
                <div className={style.desktopGearDiv}>
                    <Gear></Gear>
                </div>
                {/* <Header></Header> */}
                <h1>LIGE NU</h1>
                <CurrentPrice></CurrentPrice>

            </div>
            <div className={style.desktopDisplay}>
                <div>
                    <h1>LIGE NU</h1>
                    {/* <Header></Header> */}
                    <CurrentPrice></CurrentPrice>
                </div>
                <div>
                    <Oversigt></Oversigt>
                </div>
                <div>
                    <Historik></Historik>
                </div>
            </div>
        </>
    )
}