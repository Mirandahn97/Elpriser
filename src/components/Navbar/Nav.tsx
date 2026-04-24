import { NavLink, useLocation } from "react-router"
import { Logo } from "../Logo/Logo"
import { Gear } from "../Gear/Gear"
import style from './Nav.module.scss'

export function Nav() {

    let location = useLocation()

    return (
        <>
            <nav className={style.navStyle}>
                <div className={style.desktopLogoDiv}>
                    <Logo></Logo>
                    <p className={style.desktopName}>ELPrisen.nu</p>
                </div>
                <div className={style.gearDiv}>
                    <Gear ></Gear>
                </div>
                <ul className={style.mobileLinks}>

                    <li>
                        {/*Conditional rendering:  Det første der sker er en coondition og hvis den er rigtigt så laver den det efter spørgsmålstegnet, og eller laver den det efter ":"*/}
                        {location.pathname == "/" ? <NavLink className={style.active} to='/'>LIGE NU</NavLink> : <NavLink to='/'>LIGE NU</NavLink>}
                    </li>
                    <li>
                        {location.pathname == "/oversigt" ? <NavLink className={style.active} to='/oversigt'>OVERSIGT</NavLink> : <NavLink to='/oversigt'>OVERSIGT</NavLink>}
                    </li>
                    <li>
                        {location.pathname == "/historik" ? <NavLink className={style.active} to='/historik'>HISTORIK</NavLink> : <NavLink to='/historik'>HISTORIK</NavLink>}
                    </li>
                </ul>
            </nav>
        </>
    )
}