import { useState } from "react";
import style from './Toggle.module.scss'

export function Toggle() {
    const [enabled, setEnabled] = useState(false);

    const toggle = () => {
        setEnabled(prev => !prev);
        document.body.classList.toggle("dark");
    };

    return (
        <div className={style.toggle} onClick={toggle}>
            <div className={`toggle ${enabled ? "on" : ""}`} onClick={toggle}>
                <div className={style.circle} />
            </div>
    // </div>
    );
}