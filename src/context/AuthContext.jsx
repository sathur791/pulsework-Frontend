import {createContext,useContext,useEffect,useState} from 'react';import api from '../services/api';
const AuthContext=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('pw_user'))}catch{return null}});const [loading,setLoading]=useState(true);
useEffect(()=>{const token=localStorage.getItem('pw_token');if(!token){setLoading(false);return;}api.get('/auth/me').then(r=>{setUser(r.data.user);localStorage.setItem('pw_user',JSON.stringify(r.data.user));}).catch(()=>{localStorage.removeItem('pw_user');setUser(null)}).finally(()=>setLoading(false));},[]);
const login=async credentials=>{const {data}=await api.post('/auth/login',credentials);localStorage.setItem('pw_token',data.token);localStorage.setItem('pw_user',JSON.stringify(data.user));setUser(data.user);return data.user;};
const signup=async values=>{const {data}=await api.post('/auth/signup',values);localStorage.setItem('pw_token',data.token);localStorage.setItem('pw_user',JSON.stringify(data.user));setUser(data.user);return data.user;};
const logout=async()=>{try{await api.post('/auth/logout')}catch{}localStorage.removeItem('pw_token');localStorage.removeItem('pw_user');setUser(null);};
return <AuthContext.Provider value={{user,loading,login,signup,logout}}>{children}</AuthContext.Provider>}
export const useAuth=()=>useContext(AuthContext);
