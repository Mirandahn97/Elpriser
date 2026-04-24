import style from './Input.module.scss'

interface inputProps {
    type: string
    value?: string
}

export function Input({ type }: inputProps) {

    return (
        <>
            <div className={style.inputStyle}>
                <input type={type} />
            </div>
        </>
    )
}