import React from 'react'

const Card = (props) => {
  return (
    <div>
        <a href={props.elem.url}>
        <div className='h-40 w-44 '>
      <img className='h-full w-full object-cover ' src={props.elem.download_url} alt="" />
     <h2 className='text-lg'>{props.elem.author}</h2>
    </div>
      </a>
    </div>
  )
}

export default Card