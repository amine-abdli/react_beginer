
import './App.css'; 
import {useSelector,useDispatch} from 'react-redux'; 
import { deleteUser,updateNom } from './features/Users'; 
import {useState, useRef } from 'react';

export default function Users(){ 
    // const userList=useSelector((state)=>state.users.value) 
    const userList=useSelector(state=>state.users.users) 
    const dispatch=useDispatch(); 
    const [nom,setNom]=useState('') 

    console.log("userList", userList)
    
    return(
        <> 
            <div className='displayUsers'> 
                {userList.map((user)=>{ 
                    return <div key={user.id}> 
                            <h3>{user.name}</h3> 
                            <p>{user.username} / {user.email}<br/>{user.phone}</p>
                            <input onChange={(event)=> setNom(event.target.value)} /> 
                            <button onClick={()=>dispatch(updateNom({id:user.id,name:nom}))} >update userName</button> 
                            <button onClick={()=>dispatch(deleteUser({id:user.id}))}>delete </button> 
                        </div>
                    })
                } 
            </div> 
        </>) 
}