import Classes from './textInput.module.css'
export default function textInput({name,label,rows=0}) {
    function handleResize(e){
        e.target.style.height = 'auto'
        e.target.style.height = `${e.target.scrollHeight}px`;
    }
    return (
        <label htmlFor={name} className={Classes.label}>{label}
            {!rows?
            <label htmlFor={name} className={Classes.inputField}>
                <input id={name} className={Classes.input} type='text' name={name}/>
            </label>:
            <textarea id={name} name={name} className={Classes.textarea} rows={rows} onChange={handleResize}></textarea>
            }
        </label>
    )
}
