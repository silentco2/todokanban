import Classes from './task.module.css'
function task({title,description,priority}) {
    return (
        <div className={Classes.task}>
            <h3>{title}</h3>
            <p className={Classes.description}>{description}</p>
            <span className={`${Classes.priority} ${priority==='High'?Classes.highPriority:priority==='Low'?Classes.lowPriority:Classes.medPriority}`}>{priority}</span>
        </div>
    )
}

export default task
