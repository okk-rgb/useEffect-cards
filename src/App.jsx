import React, { useEffect, useState } from 'react'
import './App.css'
const App = () => {
  const [ data , setData] = useState([])

  useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then((res) => res.json())
    .then((data) => setData(data.products))



  },[])
  return (
    <div className='big_wrapper'>
      {
        data.map((item,index)=>(
          <div key={index} className='container'>
            <h3>{item.title}</h3>
            <img src={item.images} alt="" />
            <p>{item.description}</p>
            <p>${item.price}</p>
            <b>{item.rating}</b>
            {item.tags.map((child, index) => {
              return(
                <div className="tags_wrapper " key={index}>
                  <p>#{child}</p>
                </div>
              )
            })}
            <p>{item.category}</p>
          </div>
        ))
      }
    </div>
  )
}

export default App
