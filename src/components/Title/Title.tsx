import style from './Title.module.scss'

interface TitleProps {
    text: string;
}

export function Title({text}: TitleProps) {

    return (
        <div className={style.overskrift}>
            <h1>{text}</h1>
        </div>
    )
}