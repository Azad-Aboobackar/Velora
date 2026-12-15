import {createContext,useEffect,useState} from 'react';
import api from '../services/api';
export const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [user,setUser]=useState(null);const [loading,setLoading]=useState(true);
 useEffect(()=>{let active=true;api.get('/auth/me').then(r=>active&&setUser(r.data.user)).catch(()=>active&&setUser(null)).finally(()=>active&&setLoading(false));return()=>{active=false}},[]);
 const login=async(data)=>{const r=await api.post('/auth/login',data);setUser(r.data.user);return r.data.user};
 const register=async(data)=>{const r=await api.post('/auth/register',data);setUser(r.data.user);return r.data.user};
 const logout=async()=>{await api.post('/auth/logout');setUser(null)};
 return <AuthContext.Provider value={{user,loading,login,register,logout}}>{children}</AuthContext.Provider>
}
