"use client";
import {useEffect, useState} from "react";
type columnKey="Backlog" | "todo"|  "inProgress"|"Done";
type cardType={
  id:string;
  title:string;
  color:string;
}
export default function KanbanBoard()
{
const[backlogYazi,SetbacklogYazi]=useState("");
const[backlogSayi,setbacklogSayi]=useState(0);
const[backlogList,setbacklogList]=useState<string[]>([]);
const[backlogsecilenIndex,setbacklogSecilenIndex]=useState<number|null>(null);//bir kere daha fonksiyon yazma aynı şeyi yapıyolar zaten
const backlogDuzenle=((index: number)=>{
setbacklogSecilenIndex(index);
SetbacklogYazi(backlogList[index]);
})
const backlogKaydet=()=>{
  let yeni=backlogList.map((eleman,index)=>{
    if(index==backlogsecilenIndex)
    {
      return backlogYazi;
    }
    else{
      return eleman;
    }
  })
  setbacklogList(yeni);
  setbacklogSecilenIndex(null);//artık benim işim bitti diyorum
}
const[todoYazi,settodoYazi]=useState("");
const[todoSecilenIndex,settodoSecilenIndex]=useState<number|null>(null);
const[todoList,settodoList]=useState<string[]>([]);
const[todoIndex,settodoIndex]=useState<number|null>(null);
const todoDuzenle=((index:number)=> {
  settodoSecilenIndex(index);
  settodoYazi(todoList[index]);
})
const kaydettodo=()=>{
  let yeni=todoList.map((eleman,todoIndex)=>{
    if(todoIndex==todoSecilenIndex)
    {
      return todoYazi;
    }
    else{
      return eleman;
    }
  })
  settodoList(yeni);
  settodoIndex(null);
}
const[todoSayi,settodoSayi]=useState(0);
const[inProgressYaz,setinProgressYaz]=useState("");
const[inProgressSayi,setinProgressSayi]=useState(0);
const[inProgressList,setinProgressList]=useState<string[]>([]);
const[inProgressSecilenIndex,setinProgressSecilenIndex]=useState<number|null>(null);
const inProgressKaydet=()=>{
  let inProgressYeni=inProgressList.map((eleman,inProgressIndex)=>{
    if(inProgressIndex==inProgressSecilenIndex)
    {
      return inProgressYaz;
    }
    else{
      return eleman;
    }
  })
  setinProgressList(inProgressYeni);
  setinProgressSecilenIndex(null);
}
const[doneInp,setdoneInp]=useState("");
const[doneSayi,setdoneSayi]=useState(0);
const[doneList,setdoneList]=useState<string[]>([]);
const[doneIndex,setdoneIndex]=useState<number|null>(null);
const[columns,setColumns]=useState<Record<columnKey,cardType[]>>({
  Backlog:[{id : "1", title :"task 1",color:"bg-purple-500"},
   {id:"2",title:"task 2",color:"bg-blue-500"},
  ], 
  todo:[{id:"3",title:"task 1",color:"bg-orange-500"},
    {id:"4",title:"task 2",color:"bg-emerald-500"},
  ],
  inProgress:[{id:"5",title:"task 1",color:"bg-blue-500"},
    {id:"6",title:"task 2",color:"bg-red-500"},
  ],
  Done:[{id:"7",title:"task 1",color:"bg-teal-500"},
    {id:"8",title:"task 2",color:"bg-emerald-500"},

  ],
});
useEffect(()=>{//sayfayı yenilediğimde gitmemesi için localStorage kullanıyorum
  const savedColumns=localStorage.getItem("kanban-columns");
  if(savedColumns){
    setColumns(JSON.parse(savedColumns));
  }
  
},[]);
useEffect(()=>{
  localStorage.setItem(
    "kanban-columns",
    JSON.stringify(columns)
  );
},[columns]);

function backlogEkle()
{
 setbacklogList([...backlogList,backlogYazi]);
 SetbacklogYazi("");
}
function backlogYaz(e: React.ChangeEvent<HTMLInputElement>)
{
  SetbacklogYazi(e.target.value);
}
function backlogSil(index: number)//ul liste yapmak için kullanılıyor
{
 let yeni=backlogList.filter((_,i)=>i!==index);
 setbacklogList(yeni);
}
function todoYaz(e: React.ChangeEvent<HTMLInputElement>)
{
  settodoYazi(e.target.value);
}
function todoSil(index:number)
{
let doingYeni=todoList.filter((_,i)=>i!==index);
settodoList(doingYeni);
}
function todoEkle()
{
 settodoList([...todoList,todoYazi]);
 settodoYazi("");
}
function inProgressEkle()
{
  setinProgressList([...inProgressList,inProgressYaz]);
  setinProgressYaz("");
}
function inProgressInp(e: React.ChangeEvent<HTMLInputElement>)
{
   setinProgressYaz(e.target.value);
}
function inProgressSil(index: number)//key elemanın ıd si gibi düşünebilirsin
{
let inProgressYeni=inProgressList.filter((_,i)=>i!==index);
setinProgressList(inProgressYeni);//butonları flexin içine koyarsın
}
const inProgressDuzenle=((inProgressIndex:number)=>{
  setinProgressSecilenIndex(inProgressIndex);
  setinProgressYaz(inProgressList[inProgressIndex]);

})
const doneDuzenle=((doneIndex:number)=>
{
  setdoneIndex(doneIndex);
  setdoneInp(doneList[doneIndex]);
})
const[suruklenenKart,setSuruklenenKart]=useState<{
  eleman: cardType;
  from: columnKey;
  index: number;
}|null>(null);
function doneEkle()
{
 setdoneList([...doneList,doneInp]);
 setdoneInp("");
}
function doneSil(index:number)
{
  let doneYeni=doneList.filter((_,i)=>i!==index);
  setdoneList(doneYeni);
}
function doneInput(e: React.ChangeEvent<HTMLInputElement>)
{
  setdoneInp(e.target.value);
}
const handleDrop=(to: columnKey,toIndex: number)=>{
  if(!suruklenenKart) return;
  const{eleman,from,index:fromIndex}=suruklenenKart;
  const yeniColumns={...columns};
  yeniColumns[from]=[...yeniColumns[from]];
  yeniColumns[to]=[...yeniColumns[to]];
  const tasinanKart=yeniColumns[from].splice(fromIndex,1)[0];
  if(!tasinanKart)return;
  yeniColumns[to].splice(toIndex,0,tasinanKart);
  setColumns(yeniColumns);
  setSuruklenenKart(null);
}

const[newcardText,setnewcardText]=useState<Record<columnKey,string>>({
  Backlog:"",
  todo:"",
  inProgress:"",
  Done:"",

});
const cardColors=[
  {name: "purple" , value:"bg-purple-500"},
  {name: "blue", value: "bg-blue-500"},
  {name: "pink",value: "bg-pink-500"},
  {name: "red",value:"bg-red-500"},
  {name:"orange",value:"bg-orange-500"},
  {name:"yellow",value:"bg-yellow-500"},
  {name:"emerald",value:"bg-emerald-500"},
];
const onColorChange=(e:React.ChangeEvent<HTMLSelectElement>)=>{
  console.log(e.target.value);
}
const changeCardColor=(
  column:columnKey,
  index:number,
  newColor:string,
)=>{
  const yeniKolon=[...columns[column]];
  yeniKolon[index]={
  ...yeniKolon[index],
  color:newColor,
  };
  setColumns({
    ...columns,
    [column]:yeniKolon,
  });
};
const addCard=(column:columnKey)=>{
  if(newcardText[column].trim()=="")return;
  const newCard={
    id:Date.now().toString(),
    title:newcardText[column],
    color:"bg-blue-500",
  };
  setColumns({
    ...columns,
    [column]: [...columns[column],newCard],

  });
  setnewcardText({
    ...newcardText,
    [column]:"",
  })
}

return(
  

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6">

  <div 
  onDragOver={(e)=>e.preventDefault()}
  onDrop={(e)=>{
    e.stopPropagation();
  handleDrop("Backlog",columns.Backlog.length);
    if(!suruklenenKart)return;
    const{ eleman,from,index:fromIndex}=suruklenenKart;
    const yeniListe=[...columns.Backlog];
    const [tasinanKart]=[yeniListe.splice(fromIndex,1)[0]];//aynı kolon içerisinde taskleri bu şekilde değiştirebilirim.
    yeniListe.splice(columns.Backlog.length,0,tasinanKart);//[0]array boş değil direkt ilk elemanını alıyorum diyorum

    setColumns({
      ...columns,
      [from]:columns[from].filter((eleman)=>eleman!==suruklenenKart.eleman),
      Backlog:[...columns.Backlog,eleman],
    });
    setSuruklenenKart(null);

  }}
className="bg-white p-4 rounded">  
  {/* BACKLOG */}
<h2 className="text-black font-bold mb-4">Backlog</h2>
     {columns.Backlog.map((eleman,index)=>(
      <div 
      key={eleman.id}
      onDragOver={(e)=>e.preventDefault()}
      onDrop={(e)=>{
        e.stopPropagation();
        handleDrop("Backlog",index);
      }}
className={`${eleman.color} text-white p-3 rounded mb-2`}      >
        <DraggableItem 
         text={eleman.title}
         color={eleman.color}
         onColorChange={(newColor)=>
          changeCardColor("Backlog",index,newColor)
         }
         
         onDragStart={()=>
          setSuruklenenKart({
            eleman,
            from: "Backlog",
            index,

          })
         }
         />
        </div>
     ))}
     <input
  className="border p-2 rounded w-full text-black mb-2"
  placeholder="New Card"
  value={newcardText["Backlog"]}
  onChange={(e) =>
    setnewcardText({
      ...newcardText,
      Backlog: e.target.value,
    })
  }
/>

<button
  className="bg-black text-white px-4 py-2 rounded w-full"
  onClick={() => addCard("Backlog")}
>
  Add Card
</button>

</div>
  <div
    onDragOver={(e)=>e.preventDefault()}
    onDrop={()=>{
      handleDrop("todo",columns.todo.length);
      if(!suruklenenKart)return;
      const{eleman,from,from:fomIndex}=suruklenenKart;
      if(from=="todo")
      {
              setSuruklenenKart(null);
              return;

      }

      setColumns({   
      ...columns,
      [from]:columns[from].filter((eleman)=>eleman!==suruklenenKart.eleman),
      todo:[...columns.todo,eleman],
    })
       setSuruklenenKart(null);
  }}
    className="bg-white p-4 rounded">
    {/* TO DO */}
<h2 className="text-black font-bold mb-4">To do</h2>
    {columns.todo.map((eleman,index)=>(
      <div
      key={eleman.id}
      onDragOver={(e)=>e.preventDefault()}
      onDrop={(e)=>{
        e.stopPropagation();//event kolona gitmesin diye
        handleDrop("todo",index);
      }}
className={`${eleman.color} text-white p-3 rounded mb-2`}      >
        <DraggableItem
        text={eleman.title}
        color={eleman.color}
         onColorChange={(newColor)=>
        changeCardColor("todo",index,newColor)
      }
        onDragStart={()=>setSuruklenenKart({
          eleman: eleman,
          from: "todo",
          index,
        })
      }
      />
        </div>
    ))}
       <input
  className="border p-2 rounded w-full text-black mb-2"
  placeholder="New Card"
  value={newcardText["todo"]}
  onChange={(e) =>
    setnewcardText({
      ...newcardText,
      todo: e.target.value,
    })
  }
/>

<button
  className="bg-black text-white px-4 py-2 rounded w-full"
  onClick={() => addCard("todo")}
>
  Add Card
</button>
    </div>
  <div
  onDragOver={(e)=>e.preventDefault()}
  onDrop={()=>{
    handleDrop("inProgress",columns.inProgress.length);
    if(!suruklenenKart)return;
    const{eleman,from,from:fromIndex}=suruklenenKart;
    if(from=="inProgress")
    {
      setSuruklenenKart(null);
      return;
    }
   setColumns({
    ...columns,
    [from]:columns[from].filter((eleman)=>eleman!==suruklenenKart.eleman),
    inProgress:[...columns.inProgress,eleman],
    });
    setSuruklenenKart(null);
  }}
className="bg-white p-4 rounded">
      {/* In progress */}
<h2 className="text-black font-bold mb-4">In Progress</h2>
{columns.inProgress.map((eleman,index)=>(
  <div
  key={index}
  onDragOver={(e)=>e.preventDefault()}
  onDrop={(e)=>{
    e.stopPropagation();
    handleDrop("inProgress",index);
  }}
className={`${eleman.color} text-white p-3 rounded mb-2`}    
    >
      <DraggableItem 
       text={eleman.title}
       color={eleman.color}
       onColorChange={(newColor)=>
        changeCardColor("inProgress",index,newColor)
       }
       onDragStart={()=>setSuruklenenKart({eleman: eleman,
         from: "inProgress",
         index,
         
      })
      }
       />
    
    </div>
))}
   <input
  className="border p-2 rounded w-full text-black mb-2"
  placeholder="New Card"
  value={newcardText["inProgress"]}
  onChange={(e) =>
    setnewcardText({
      ...newcardText,
      inProgress: e.target.value,
    })
  }
/>

<button
  className="bg-black text-white px-4 py-2 rounded w-full"
  onClick={() => addCard("inProgress")}
>
  Add Card
</button>
</div>
<div
 onDragOver={(e)=>e.preventDefault()}
onDrop={()=>
  {
  handleDrop("Done",columns.Done.length);
  if(!suruklenenKart)return;
  const{eleman,from,from:fromIndex}=suruklenenKart;
  if(from=="Done")
  {
    setSuruklenenKart(null);
    return;
  }
  setColumns({
    ...columns,
    [from]:columns[from].filter((eleman=>eleman!==suruklenenKart.eleman)),
    Done:[...columns.Done,eleman],
  })
  setSuruklenenKart(null);
}}
className="bg-white p-4 rounded">
{/*Done*/}
<h2 className="text-black font-bold mb-4">Done</h2>
{columns.Done.map((eleman,index)=>(
  <div
  key={index}
  onDragOver={(e)=>e.preventDefault()}
  onDrop={(e)=>{
    e.stopPropagation();
    handleDrop("Done",index);
  }}
className={`${eleman.color} text-white p-3 rounded mb-2`}  >
    
    <DraggableItem 
    text={eleman.title}
    color={eleman.color}
    onColorChange={(newColor)=>
changeCardColor("Done",index,newColor)
    }
    onDragStart={()=>setSuruklenenKart({eleman: eleman,
      from: "Done",
      index,
    })
  }
    />
    </div>
))}
   <input
  className="border p-2 rounded w-full text-black mb-2"
  placeholder="New Card"
  value={newcardText["Done"]}
  onChange={(e) =>
    setnewcardText({
      ...newcardText,
      Done: e.target.value,
    })
  }
/>

<button
  className="bg-black text-white px-4 py-2 rounded w-full"
  onClick={() => addCard("Done")}
>
  Add Card
</button>
   </div>
   </div>
  
);
 
}
function DraggableItem({text,
  color,
  onColorChange,
  onDragStart,
}:{
  text:string,
  color:string,
  onColorChange:(newColor:string)=>void;
  onDragStart:()=>void;
})
 {
return(
<div 
draggable
onDragStart={onDragStart}
className={`${color} text-white rounded mb-2 cursor-move flex items-center justify-between p-2`}>  <span>{text}</span>
  <select
className="text-black text-xs rounded p-1 bg-transparent"
  value={color}
  onChange={(e)=>{
    onColorChange(e.target.value)}}
  >
    <option value="bg-purple-500">purple</option>
    <option value="bg-blue-500">blue</option>
    <option value="bg-pink-500">pink</option>
    <option value="bg-red-500">red</option>
    <option value="bg-orange-500">orange</option>
    <option value="bg-yellow-500">yellow</option>
    <option value="bg-emerald-500">emerald</option>
    </select>
    </div>
);

}

