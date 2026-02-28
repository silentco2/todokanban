import Classes from './radioInput.module.css'
export default function RadioInput({title,items}) {
    return (
        <>
            <legend>{title}</legend>
            <fieldset className={Classes.menu}>
                {items.map((item,idx)=>
                    <label key={idx} htmlFor={item} className={Classes.label}>
                        <input type='radio' id={item} name={title} value={item} className={Classes.radio} defaultChecked={idx===0}/>{item}
                    </label>
                )}
            </fieldset>
        </>
    )
}
