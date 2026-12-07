import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import auth from './auth'

function adddata(){
let [weight,setwater]=useState('');
let [error,seterror]=useState(null);
let navi=useNavigate();
let err;
if(error===null){
err =''
}else{
    err=error;
}


let username= useSelector(store=>store.weight.user);

function adddata(event){
event.preventDefault();
if(isNaN(weight)|| weight.trim() === '' || Number(weight) <= 0){
    seterror('Please enter a valid number');
        return;
}
seterror(null);
let time = new Date().toLocaleString('en-GB');
let olddata = JSON.parse(localStorage.getItem(username));
if (olddata) {
    let today = new Date().toLocaleDateString('en-GB');
    let exists = olddata.map(item => item[0].split(',')[0] === today);
    if(exists.includes(true)){
        seterror('The Date had already been taken')
        return;
    }
    olddata.push([time, weight]);
    navi('/homepage');
    alert('Data added');
} else {
    olddata = [[time, weight]];
     navi('/homepage');
    alert('Data added');
}
localStorage.setItem(username, JSON.stringify(olddata));
document.getElementById('a').value='';
}

    return(
    
          <>
          <div className="add1">
          <Link to='/homepage'>Back To HomePage</Link>
          </div>
        
        <div className="mainbox">
      <h2>Add Your Weight</h2>
      <form onSubmit={adddata}>
        <input className="inp1"  readOnly value={new Date().toLocaleDateString('en-GB')}></input>
        <br></br>
        <input className="inp2" id='a' placeholder="Enter the Weight" required onChange={(event)=>setwater(event.target.value)}></input>
        <br></br>
        <p className="p1">{err}</p>
        <button className="btn1" type="submit">Submit</button>
      </form>
        </div>
        </>
    )
}




export default auth(adddata)