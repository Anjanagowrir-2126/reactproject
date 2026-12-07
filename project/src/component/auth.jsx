import { Component, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";



export const auth = (Component)=>{
function Wrapper (){
    let user = useSelector(state=>state.weight.user);
    let navigate=useNavigate();
    useEffect(()=>{
        if(!user){
            navigate('/');
        }
    },[user]);
    return <Component></Component>
}
return Wrapper
}
export default auth;