import {createAsyncThunk, createSlice} from '@reduxjs/toolkit' 
// import {usersData} from './UsersData' 
import axios from 'axios'

const initialState={ 
    loading:false, 
    users:[], 
    error:'' 
}
const fetchUsers =createAsyncThunk('users/fetchUsers', ()=>{ 
    return axios.get('https://jsonplaceholder.typicode.com/userss') 
    .then(response=>response.data) 
})

export const userSlice=createSlice({
    name:"users", 
    initialState:initialState, 
    reducers:{
        addUser:(state,action)=>{ 
            state.users.push(action.payload); 
        },
        deleteUser:(state,action)=>{ 
            state.users=state.users.filter(user=>user.id!=action.payload.id) 
        },
        updateNom:(state,action)=>{ 
            state.users=state.users.map(
                (user)=>{
                    if(user.id===action.payload.id){ 
                        return ({...user,name:action.payload.name}) }
                    else{
                        return user;
                    }
            })
        }
    }, 
    extraReducers:(builder)=>{ 
        builder.addCase(fetchUsers.pending,state=>{ 
            state.loading=true 
        }) 
        builder.addCase(fetchUsers.fulfilled,(state,action)=>{ 
            state.loading=false; 
            state.users=action.payload 
        }) 
        builder.addCase(fetchUsers.rejected,(state,action)=>{ 
            state.loading=false; state.users=[]; 
            state.error=action.error.message;
        })
    }
});
export {fetchUsers}
export const {addUser,deleteUser,updateNom}=userSlice.actions; 
export default userSlice.reducer;
