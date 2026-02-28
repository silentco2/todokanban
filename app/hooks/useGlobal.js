import { useQuery, useQueryClient } from '@tanstack/react-query';
export default function useGlobal() {
    const queryClient = useQueryClient();
    const {data:totalTasks=[]} = useQuery({queryKey: ['totalTasks'],staleTime: Infinity,
        initialData: [],
        queryFn: () => [],
    })
    const {data:searchStr=''} = useQuery({queryKey: ['searchStr'],staleTime: Infinity,
        initialData: '',
        queryFn: () => '',
    })
    const setSearchStr = (updater)=>{queryClient.setQueryData(['searchStr'],
        (oldStr='')=> typeof updater === 'function'? updater(oldStr) : updater)}
    const setTotalTasks = (updater)=>{queryClient.setQueryData(['totalTasks'],
        (oldTasks=[])=> typeof updater === 'function'? updater(oldTasks) : updater)}
    return {totalTasks,setTotalTasks,searchStr,setSearchStr}
}
