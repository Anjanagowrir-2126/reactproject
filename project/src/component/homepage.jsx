import { useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate,} from "react-router-dom"
import auth from "./auth";
import { removeUser } from "../createslice";

function homepage(){
let username= useSelector(store=>store.weight.user);
let navi =useNavigate();
let dispatch = useDispatch();
let data = JSON.parse(localStorage.getItem(username));
 if (!data) {
        data = [];
    }    
data.sort((a, b) => {
        let dateA = a[0].split(',')[0].split('/').reverse().join('-');
        let dateB = b[0].split(',')[0].split('/').reverse().join('-');
        return new Date(dateB) - new Date(dateA);
    });

let [start,setstart]=useState('');
let [end,setend]=useState('');
 function search(event){
    event.preventDefault();
    let startdata = data.find(
        item => item[0].split(',')[0] === start
    );
     let enddata = data.find(
        item => item[0].split(',')[0] === end
    );
if(!startdata || !enddata){
    alert('Data dosnt matches');
    document.getElementById('a').value=null;
    document.getElementById('b').value=null;
    return;
}
let difference = Number(enddata[1])-Number(startdata[1]);
alert(`The difference is ${difference}`)
 }


let [currentpage, setcurrentpage] = useState(1);

let recordsperpage = 1;
let lastindex = currentpage * recordsperpage;
let firstindex = lastindex - recordsperpage;
let records = data.slice(firstindex, lastindex);
let totalpages = Math.ceil(data.length / recordsperpage);


    return(
        <>
        <nav className="nav1">
 <h2 className="h21">Haii {username}</h2>
        <div className="mainbox2">
 <Link to='/'>New Profile</Link>
<Link to='/loginpage' onClick={() => dispatch(removeUser())}>
  LogOut
</Link>

 <Link to='/adddata'>Add Data</Link>
        </div>
        </nav>
<form onSubmit={search} style={{ marginLeft: "10px" }}>
    <label>Start Date:-</label>
<input className="aa" id='a' placeholder="Enter the Start Date" onChange={(event)=>setstart(event.target.value)} required></input>
<label>End Date:-</label>
<input className="bb" id='b' placeholder="Enter the End Date" onChange={(event)=>setend(event.target.value)} required></input>
<button className="btn2" type="submit">Search</button>
</form>





<table className="table1">
  <thead>
    <tr>
        <th>Date</th>
        <th>Time</th>
        <th>Weight</th>
        <th>Changes</th>
        <th>Edit</th>
        <th>Delete</th>
    </tr>
</thead>   
<tbody>
    {data.length === 0 ? (
        <tr><td colSpan="6">No Data Available</td></tr>
    ) : (
        records.map((item, index) => {
            let actualindex = firstindex + index;
            return (
                <tr key={actualindex}>
                    <td>{item[0].split(',')[0]}</td>
                    <td>{item[0].split(',')[1]}</td>
                    <td>{item[1]}</td>
                    <td>
                        {actualindex === data.length - 1
                            ? '-'
                            : Number(item[1]) - Number(data[actualindex + 1][1])
                        }
                    </td>
                    <td>
                        <button className="edit-btn" onClick={() => navi(`/editpage/${encodeURIComponent(item[0])}`)}>Edit</button>
                    </td>
                   <td>
             

    <button
        type="button"
        className="delete-btn"
        data-bs-toggle="modal"
        data-bs-target={`#deleteModal${encodeURIComponent(item[0])}`}
    >
        Delete
    </button>

    <div
        className="modal fade"
        id={`deleteModal${encodeURIComponent(item[0])}`}
        tabIndex="-1"
    >
        <div className="modal-dialog">
            <div className="modal-content">

                <div className="modal-header">
                    <h5 className="modal-title">Confirm Delete</h5>
                </div>

                <div className="modal-body">
                    Are you sure you want to delete this data?
                </div>

                <div className="modal-footer">

                    <button
                        type="button"
                        className="btn btn-secondary"
                        data-bs-dismiss="modal"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className="btn btn-danger"
                        data-bs-dismiss="modal"
                        onClick={() => {
                            let data = JSON.parse(localStorage.getItem(username));

                            let index = data.findIndex(
                                (value) => value[0] === item[0]
                            );

                            data.splice(index, 1);

                            localStorage.setItem(username, JSON.stringify(data));

                            navi('/homepage');
                        }}
                    >
                        Yes, Delete
                    </button>

                </div>

            </div>
        </div>
    </div>
</td>

                </tr>
                )}))}
</tbody>   
</table>
<div className="pag">
    <button className="pagbtn1"
        disabled={currentpage === 1}
        onClick={() => setcurrentpage(currentpage - 1)}>Previous</button>
    Page {currentpage} of {totalpages}
    <button className="pagbtn2"
        disabled={currentpage === totalpages}
        onClick={() => setcurrentpage(currentpage + 1)}>Next</button>
</div>

        </>
    )


}


export default auth(homepage)



