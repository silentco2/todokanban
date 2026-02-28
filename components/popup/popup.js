import Button from '@mui/material/Button';
import CloseIcon from '@mui/icons-material/Close';
import TextInput from '../inputs/textInput/textInput';
import RadioInput from '../inputs/radioInput/radioInput';
import Classes from './popup.module.css'
import useGlobal from '@/app/hooks/useGlobal';
export default function Popup({ref,category}) {
    const { setTotalTasks } = useGlobal();
    function close(){ref.current?.close();}
    function handleBackdropClose(e){if (e.target === ref.current) close(); }
    function createNewTask(e){
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const newTask = {
            title:data.get('title'),
            description:data.get('description'),
            priority:data.get('Priorety'),
            category
        }
        setTotalTasks((totalTasks)=>[...totalTasks,{...newTask}])
        close();
    }
    return (
        <dialog className={`${Classes.popup} glass-card`} ref={ref} onClick={handleBackdropClose}>
            <div className={Classes.title}>
                <h3>Add Task</h3>
                <CloseIcon onClick={close} className={Classes.close}/>
            </div>
            <form method='POST' onSubmit={createNewTask}>
                <TextInput name='title' label='Title'/>
                <TextInput name='description' label='Description' rows={3}/>
                <RadioInput title='Priorety' items={['Low','Medium','High']}/>
                <Button type='submit'
                    sx={{borderColor:'var(--blue)',color:'var(--blue)'}} 
                    className={Classes.button}
                    variant="outlined">Add task
                </Button>
            </form>
        </dialog>
    )
}