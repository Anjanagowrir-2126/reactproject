import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import{adduser} from '../createslice';


function lodinpage(){

let [name,setname]=useState('');
let [password,setpassword]=useState('');
let [error,seterror]=useState(null);
let navigate =useNavigate();
const dispach = useDispatch();
let err;
if(error===null){
err ='';
}else{
err=error;
}

function check(event){
event.preventDefault();
if(name.trim().length >= 2 && password.trim().length>=2){
let users =  JSON.parse(localStorage.getItem('users'));
if(!users){
    users=[]
}
let mainuser =users.map((item)=>item.name===name.trim() && item.password===password.trim());
if(mainuser.includes(true)){
  dispach(adduser({user:name.trim()}))
  navigate('/homepage');
}else{
seterror('Cannot find the user')
}
}else{
seterror('Enter the details properly')
}

}
    return(
        <>
        <div className="mainbox">
      <h2>Login</h2>
      <form onSubmit={check}>
        <input className="inp1" placeholder="Enter the Username" onChange={(event)=>setname(event.target.value)} required></input>
        <br></br>
        <input className="inp2" placeholder="Enter the Password" onChange={(event)=>setpassword(event.target.value)} required type="password"></input>
        <br></br>
        <p className="p1">{err}</p>
        <button className="btn1" type="submit">Submit</button>
      </form>
      <Link to='/' className="link1">Register the user</Link>
        </div>
  
        </>
    )
}

export default lodinpage;