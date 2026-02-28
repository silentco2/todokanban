'use client';
import { useRef, useState } from "react";
import Navbar from "@/components/navbar/navbar";
import TaskColumn from "@/components/taskColumn/taskColumn";
import Popup from "@/components/popup/popup";
import Classes from "./page.module.css";
const columns = [{title:'TO DO',color:'blue'},{title:'IN PROGRESS',color:'orange'},{title:'IN REVIEW',color:'purple'},{title:'DONE',color:'green'}]
export default function Home() {
  const popup = useRef(null);
  const [category,setCategory] = useState('');
  function openPopup(category){
    popup.current?.showModal();
    setCategory(category);
  }
  return (
    <>
      <Navbar/>
      <main className={Classes.tasks}>
        {columns.map(column=>
          <TaskColumn key={column.title} title={column.title} color={column.color} openPopup={openPopup}/>
        )}
      </main>
      <Popup ref={popup} category={category}/>
    </>
  );
}
