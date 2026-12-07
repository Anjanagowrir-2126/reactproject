import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { adduser } from "../createslice";



function registerpage(){
 let [name,setname]=useState('');
 let [password,setpassword]=useState('');
 let [confirmpassword,setconfirmpassword]=useState('');
 let [error,seterror]=useState(null);

let navigate=useNavigate(); 
let dispatch =useDispatch();

let err;
if(error === null){
    err='';
}else{
    err=error;
}
 
function create(event) {
event.preventDefault();
let users = JSON.parse(localStorage.getItem('users'));
    if (!users){
        users = [];
    }
    let existingUser = users.map((item) => item.name.toLowerCase() === name.trim().toLowerCase());
    if (existingUser.includes(true)) {
        seterror('Username already exists');
        return;
    }
if(password === confirmpassword &&name.trim().length >= 3 && password.trim().length >= 2){
        seterror(null);
        users.push({
            name: name.trim(),
            password: password
        });
        localStorage.setItem('users', JSON.stringify(users));
        
        dispatch(adduser({user:name.trim()}))
        navigate('/loginpage');
    } else {
        seterror('Enter the details properly');
    }}


 return(
    <>
    <div className="mainbox">
     <h2>Register</h2>
     <form onSubmit={create}>
        <input className="inp1" placeholder="Enter the Uername" onChange={(event)=>setname(event.target.value)} required></input>
     <br></br>
        <input className="inp2" placeholder="Enter the password" onChange={(event)=>setpassword(event.target.value)} required type="password"></input>    
    <br></br> 
        <input className="inp3" placeholder="Confirm Password" onChange={(event)=>setconfirmpassword(event.target.value)} required type="password"></input>  
    <br></br>
      <p className="p1"> {err}</p> 
        <button className="btn1" type="submit"> Click to Submit </button>
    <br></br>
    <Link to='/loginpage' className="link1">Already Registered</Link>
     </form>
    </div>
    </>
 )

}


export default registerpage;