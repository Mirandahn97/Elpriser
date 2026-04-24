import style from './CirclePrice.module.scss'

interface CirclePriceProps {
    price: number
    priceDesc: string
}


export function CirclePrice({ price, priceDesc }: CirclePriceProps) {


    return (
        <>
        <div className={style.test}>
            <div className={style.CircleStyle}>
                <h4>{price}KR</h4>
                <p>PR. KWH</p>
            </div>
            <div className={style.priceDescStyle}>
                <p>{priceDesc}</p>
            </div>
            </div>
        </>
    )

}