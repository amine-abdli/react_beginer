
import {useDispatch,useSelector} from 'react-redux'; 
import {useRef } from 'react' 
import {addUser} from "./features/Users"; 
import {fetchUsers} from "./features/Users";
import "./App.css" 
import Users from "./Users"; 

function App(){ 
  const dispatch=useDispatch(); 
  // const usersList=useSelector(data=>data.users.value) 
  // console.log(usersList);

  const data=useSelector(state=>state.users.users) 
  const loading=useSelector(state=>state.users.loading) 
  const error=useSelector(state=>state.users.error)

  function loadUsers(){ 
    dispatch(fetchUsers()); 
  }

  const name=useRef(''); 
  const username=useRef(''); 
  const email=useRef(''); 
  const phone=useRef(''); 

  function ajouter(){ 
      const id=data[data.length-1].id; 
      dispatch(
        addUser(
          {id:id,
            name:name.current.value,
            username:username.current.value,
            email:email.current.value,
            phone:phone.current.value,
          }
        )
      ) 
      name.current.value=""; 
      username.current.value=""; 
      email.current.value=""; 
      phone.current.value=""; 
  } 

  return <div className="App"> 

      <div className='form'>
        <input type="text" placeholder="Nom" ref={name} /> 
        <input type="text" placeholder="username" ref={username}/> 
        <input type="text" placeholder="Email" ref={email} /> 
        <input type="text" placeholder="Téléphone" ref={phone}/> 
        <button onClick={()=>{ajouter()}}>ajouter</button> 
      </div>

      <button onClick={loadUsers}>charger users</button> 
      {loading && <h1>chargement...</h1>} 
      {(!loading && data.length>0) && 
        <Users /> 
      } 
      { (!loading && error) && <p style={{color:'red'}}>{error}</p>} 
    </div> 
} 

export default App;
