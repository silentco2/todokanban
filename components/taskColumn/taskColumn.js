import Button from '@mui/material/Button';
import Task from '../task/task';
import useGlobal from '@/app/hooks/useGlobal';
import AddIcon from '@mui/icons-material/Add';
import Classes from './taskColumn.module.css'
export default function TaskColumn({color,title,openPopup}) {
    const { totalTasks,searchStr } = useGlobal();
    const tasks = totalTasks?.filter(task=>task.category===title)
    const searchedTasks = tasks.filter(task=>searchStr!==''?Object.values(task).some(value=>value.toLowerCase().includes(searchStr.toLowerCase())):task)
    return (
        <section className={Classes.column}>
            <div className={Classes.header}>
                <span className={Classes.color} style={{backgroundColor:`var(--${color})`}}></span>
                {title} 
                <span className={Classes.number}>{searchedTasks.length}</span>
            </div>
            {searchedTasks.map(task=><Task key={task.title+task.description} title={task.title} description={task.description} priority={task.priority}/>)}
            <Button 
                sx={{borderColor:'var(--text-color-secondary)',borderStyle:'dashed',color:'var(--text-color-secondary)'}} 
                className={Classes.button} 
                variant="outlined"
                onClick={()=>openPopup(title)}
            >
                <AddIcon/> Add tasks
            </Button>
        </section>
    )
}
