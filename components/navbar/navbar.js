import Toolbar from '@mui/material/Toolbar';
import Searchbar from './searchbar/searchbar';
import GridViewIcon from '@mui/icons-material/GridView';
import Classes from './navbar.module.css'
import useGlobal from '@/app/hooks/useGlobal';
export default function Navbar() {
  const { totalTasks } = useGlobal();
  return (
    <Toolbar className={Classes.nav}>
      <span className={Classes.iconWrapper}><GridViewIcon/></span>
      <div className={Classes.title}>
        <h3>KANBAN BOARD</h3>
        <p>{totalTasks.length} tasks</p>
      </div>
      <Searchbar/>
    </Toolbar>
  );
}
