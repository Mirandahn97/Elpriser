import { useRef } from 'react';
import gear from '../../assets/gear.svg'
import style from './Gear.module.scss'
import circle from '../../assets/circle.svg'

export function Gear() {
const dialogRef = useRef<HTMLDialogElement>(null);

const openDialog = () => {
    dialogRef.current?.showModal();
}
const closeDialog = () => {
    dialogRef.current?.close();
}

    return (
        <>

            <img className={style.gearStyle} src={gear} alt=""  onClick={openDialog}/>
            <dialog id='settings'>
                <img src={circle} alt="" onClick={closeDialog}/>
                <p>hej</p>
            </dialog>

        </>
    )
}