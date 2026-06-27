import React, { useEffect, useState } from 'react'
import  axios from "axios";
import Card from './components/Card';

const App = () => {
  const [data, setdata] = useState([])
  const [index, setindex] = useState(1)

 async function getData(){
    console.log('data aa gaya');
   const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
   
setdata(response.data)
 }

 useEffect(function(){
 getData()
 },[index])

 let userData = <h3 className='text-gray-400 absolute text-lg font-bold top-1/2 left-1/2 -translatex-1/2 -translatey-1/2' >Loding....</h3>

 if(data.length>0){
  userData =data.map((elem,idx)=>{ 
    return <div key={idx}>
      <Card elem={elem}/>
    </div>
  })
 }
 
   
  return (
    <div className='bg-black  overflow-auto p-5 text-white'>
     <h1 className='fixed h-10 w-10 text-black rounded-full flex text-xl font-bold items-center justify-center bg-white'>{index}</h1>
     <div className='flex h[80%] flex-wrap gap-10 my-10'>
     {userData}
     </div>
     <div className=' flex justify-center items-center gap-8 p-4'>
      <button onClick={()=>{
       if(index>1){
         setindex(index-1)
         setdata([])
       }

      }} className='bg-amber-300 text-black cursor-pointer active:scale-95 font-bold rounded px-4 py-1' >Prev</button>
      <h2>page {index}</h2>
      <button onClick={()=>{
        setindex(index+1)
        setdata([])
      }} className='bg-amber-300 text-black cursor-pointer active:scale-95 font-bold rounded px-4 py-1'>Next</button>
     </div>
    </div>
  )
}

export default App