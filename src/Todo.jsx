import React, { useState } from 'react'

const Todo = () => {
    const [name,setName]=useState('');
    const [number,setNumber]=useState();
    const [address,setAddress]=useState('')
    const [store,setStore]=useState([])
    const [editingIndex,setEditingIndex]=useState(null);

    console.log(name,number,address);

    const handlerSubmit=(e)=>{
        e.preventDefault();
        if(!name.trim() && !number.trim() && !address.trim()) return;
        if(editingIndex==null){
        setStore([...store,{name,number,address}])
        }else{
          store[editingIndex].name=name;
          store[editingIndex].number=number;
          store[editingIndex].address=address;
          setEditingIndex(null);
          
        }
        setAddress('')
        setName('')
        setNumber('')
    }
    
    return (
        <>
            <h1>CRUD OPERATION</h1>
            <div>
                <form className='operation' onSubmit={handlerSubmit}>
                    <input 
                        type="text"
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                        placeholder='Enter your name here..'
                    />
                    <input 
                        type="number"
                        value={number}
                        onChange={(e)=>setNumber(e.target.value)}
                        placeholder='Enter your number'
                    />
                    <input 
                        type="text"
                        placeholder='Enter your Address'
                        value={address}
                        onChange={(e)=>setAddress(e.target.value)}
                    />
                    <button>{editingIndex==null?"Add":"Save"}</button>
                </form>

                <table className='todo-table'>
                    <thead>
                        <tr>
                            <th>Sno</th>
                            <th>Sname</th>
                            <th>Sno</th>
                            <th>SAddress</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {store.map((item, idx) => {
                            return (
                                <tr key={idx}>
                                    <td>{idx + 1}</td>
                                    <td>{item.name}</td>
                                    <td>{item.number}</td>
                                    <td>{item.address}</td>
                                    <td>
                                       <button onClick={() =>{ (setName(store[idx].name), setNumber(store[idx].number), setAddress(store[idx].address)),setEditingIndex(idx)}}>Edit</button>
                                       <button onClick={()=>setStore(store.filter((_,i)=>i!=idx))}>Delete</button>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default Todo
