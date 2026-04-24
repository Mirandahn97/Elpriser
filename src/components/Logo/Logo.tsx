import style from './Logo.module.scss'
import logo from '../../assets/logo.png'

export function Logo() {

    return(
        <>
        <img className={style.logoStyle}src={logo} alt="" />
        </>
    )
}