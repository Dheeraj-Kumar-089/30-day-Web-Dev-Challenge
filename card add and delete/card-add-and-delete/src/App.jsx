import React, { useState } from 'react';
import Card from '../components/Card';



const App = () => {


  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [role, setRole] = useState('');
  const [description, setDescription] = useState('');


  const localdata = JSON.parse(localStorage.getItem('all-users')) || []

  const [allUsers, setAllUsers] = useState(localdata);

  function submitHandler(e) {
    e.preventDefault();

    let newUsers = [...allUsers];
    newUsers.push({ name, image, role, description })

    setAllUsers(newUsers);
    localStorage.setItem('all-users',JSON.stringify(newUsers));
    setName('');
    setImage('');
    setRole('');
    setDescription('');
  }

  function deleteHandler(idx) {

    const copyUsers = [...allUsers]

    const conf = confirm('Are you really want to delete this element?')

    if(conf){
      copyUsers.splice(idx, 1)
    }else{
      alert('element Not Deleted')
    }

    setAllUsers(copyUsers)
    localStorage.setItem('all-users',JSON.stringify(copyUsers))

  }



  return (
    <div className='p-8 h-[25%] w-[100%] text-white'>
      <form className='flex flex-wrap justify-between items-center w-[100%]' onSubmit={submitHandler}>
        <div className='w-[50%] mb-4'>
          <label htmlFor='name'>Name: </label>
          <input className='p-1 border rounded-sm' id='name' name='name' value={name} type='text' placeholder='Enter your name' onChange={(e) => {
            setName(e.target.value);
          }}></input>
        </div>
        <div className='w-[50%] mb-4'>
          <label htmlFor='image'>Image Url: </label>
          <input className='p-1 border rounded-sm' id='image' name='image' value={image} type='text' placeholder='Enter your image url' onChange={(e) => {
            setImage(e.target.value);
          }}></input></div><div className='w-[50%] mb-4'>
          <label htmlFor='role'>Role: </label>
          <input className='p-1 border rounded-sm' id='role' name='role' value={role} type='text' placeholder='Enter your role' onChange={(e) => {
            setRole(e.target.value);
          }}></input></div><div className='w-[50%] mb-4'>
          <label htmlFor='description'>Description: </label>
          <input className='p-1 border rounded-sm' id='description' name='description' value={description} type='text' placeholder='Enter your description' onChange={(e) => {
            setDescription(e.target.value);
          }}></input></div>

        <button className='bg-green-600 p-3 rounded-md active:scale-95 cursor-pointer m-auto w-[50%] mt-5'>Submit</button>
      </form>
      <div className='px-4 py-10 gap-4 flex flex-wrap'>
        {allUsers.map(function (elem, idx) {

          return <Card elem={elem} idx={idx} deleteHandler={deleteHandler} />;
        })}
      </div>
    </div>
  );
};

export default App;
