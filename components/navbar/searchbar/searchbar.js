import SearchIcon from '@mui/icons-material/Search';
import Classes from './searchbar.module.css'
import useGlobal from '@/app/hooks/useGlobal';
export default function Searchbar() {
  const {setSearchStr}= useGlobal();
  function searchTasks(e){
    setSearchStr(()=>e.currentTarget.value)
  }
    return (
        <label htmlFor='searchbar' className={Classes.searchbar}>
            <span className={Classes.iconWrapper}>
              <SearchIcon fontSize='small'/>
            </span>
            <input 
              id='searchbar' 
              name='searchbar' 
              className={Classes.searchInput}
              placeholder="Search…"
              aria-label='search'
              onChange={searchTasks}
            />
        </label>
    )
}
