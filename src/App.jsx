import axios from 'axios'
import React, { useEffect, useState } from 'react'
import 'remixicon/fonts/remixicon.css'
1
2
// curl -H "Authorization: YOUR_API_KEY" \
//   "https://api.pexels.com/v1/search?query=people"

const API_KEY ="D3IaPY1GaRwPMi3lFexvS24nCxVlYwQNRIOM4whlzsQeKKoSuSJjIA7Z";

const option = {
  headers: {
    authorization: API_KEY,
  },
};

const App = () => {

  const [imageData, setImageData] = useState([]);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("nature");
  const [Loading, setLoading]= useState(false);

async function fetchData(){
  try{
    setLoading(true);
 let {data} = await axios.get(`https://api.pexels.com/v1/search?query=${query}&page${page}=1&per_page=12`,option);
    setImageData((prev)=>[...prev, ...data.photos]);
  // setImageData(data.photos);
  // console.log(data)
  }catch(error){
    console.log(error)
  }finally{
    setLoading(false)
  }
   
  };
  const searchBar = (e)=>{
      e.preventDefault();
      const val = e.target[0].value.trim();
      setImageData([])
      setQuery(val);

  }
  const LoadMoreImage = ()=>{
    setPage(page + 1);
    console.log(page)
  }

  useEffect(()=>{
    fetchData()
  },[page,query])

  
  return (
    <div className=' min-h-screen bg-gray-200 py-12'>
      <h1 className='font-bold text-5xl text-indigo-600 text-center'>
          📸 Image Gallery- Nature</h1>
          <form action="" className='text-center mt-12' onSubmit={searchBar}>
            <input className='p-3 bg-white rounded-l-xl w-[350px]' placeholder='Search Here'></input>
            <button type='submit'
             className='bg-indigo-500 p-3 px-8 rounded-r-xl hover:scale-105 text-white transition-transform '>search</button>
          </form>
<div className='w-full flex justify-center'>
          {
            Loading && <i className="ri-reset-right-line  inline-block text-5xl text-black animate-spin"></i>
  } 
  </div>

            
          
          <div className='grid grid-cols-4 gap-11 p-12'>
            {
              imageData.map((item, index)=>(
                <div key={index} className='p-2 rounded-lg'>
                  <img src={item.src?.medium} alt="" 
                   className='rounded-xl h-[180px] w-full object-cover hover:scale-105 transition-transform duration-300'/>
                   <div className='flex items-center justify-between'>
                   <a href={item.url} target='_blank'><i className="ri-download-cloud-line"></i>Download</a>
                   <p>{item?.photographer}</p>
                   </div>    
                </div>

              ))
            }
          </div>
          <div className='w-full text-center'>
            <button className='py-2 px-16 text-white bg-amber-500 rounded-2xl hover:scale-105' onClick={LoadMoreImage}>Load More</button>
          </div>

    </div>
  )
}

export default App



