import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { useSelector } from "react-redux";
import { Link } from "react-router-dom"
import auth from "./auth";

function editpage(){

let id =useParams().id;
let navi = useNavigate();

 let username = useSelector(store => store.weight.user);
let data = JSON.parse(localStorage.getItem(username))
let index = data.findIndex(item=>item[0]=== id);
let record = data[index];
let [weight, setwater] = useState(record ? record[1] : '');
let [err,seterr]=useState(null);
let error;
if(err===null){
    error=''
}else{
    error=err
}



function edit(event){
 event.preventDefault();

if(isNaN(weight)|| weight.trim() === '' || Number(weight) <= 0){
    seterr('Please enter a valid number');
        return;
}
seterr(null);
    data[index][1]= weight;
    localStorage.setItem(username, JSON.stringify(data));
    navi('/homepage')
}

return(
    <>
     <div className="add1">
          <Link to='/homepage'>Back To HomePage</Link>
          </div>
        <div className="mainbox">
      <h2>Edit Your Weight </h2>
      <form onSubmit={edit} >
<input className="inp1" readOnly value={id.split(',')[0]} />
        <br></br>
        <input className="inp2" placeholder="Enter the Weight" required value={weight} onChange={(event)=>setwater(event.target.value)}></input>
        <br></br>
        <p className="p1">{error}</p>
        <button className="btn1" type="submit">Submit</button>
      </form>
        </div>
    </>
)


}


export default auth(editpage)