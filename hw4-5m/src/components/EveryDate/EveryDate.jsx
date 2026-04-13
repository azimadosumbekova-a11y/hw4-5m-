import React from 'react'

const EveryDate = ({item,deleteFn}) => {
  return (
    <>
    <div>
      <h1>{item.title}</h1>
      <div>{item.body}</div>
      <button onClick={()=>deleteFn(item.id)}> удалть </button>


    </div>
    </>
  )
}

export default EveryDate
