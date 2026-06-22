import React from 'react';

const Card = (props) => {
  return (
    <div className='p-4 w-[12rem] rounded-[5px] flex flex-col gap-2 justify-center items-center bg-[rgb(25,25,25)]'>
      <img className='h-[50px] w-[50px] rounded-[50%] object-cover mb-6' src={props.elem.image} />
      <h1 className='text-2xl font-bold'>{props.elem.name}</h1>
      <h5 className='text-blue-300'>{props.elem.role}</h5>
      <p>{props.elem.description}</p>
      <button className='bg-red-600 p-2 rounded-md' onClick={() => {
        props.deleteHandler(props.idx);
      }}>Remove</button>

    </div>
  );
};

export default Card;
