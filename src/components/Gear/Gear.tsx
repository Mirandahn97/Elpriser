import { useRef } from 'react';
import { Toggle } from '../Toggle/Toggle';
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
            <dialog className={style.dialogStyle} id='settings' ref={dialogRef}>
                <img src={circle} alt="" onClick={closeDialog}/>
                <h1>INDSTILLINGER</h1>
                <div className={style.toggleDivStyle}>
                <Toggle></Toggle>
                <Toggle></Toggle>
                </div>
            </dialog>

        </>
    )
}