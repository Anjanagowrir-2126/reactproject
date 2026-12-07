import {createBrowserRouter} from "react-router-dom"

import Registerpage from "./component/registerpage"
import Loginpage from "./component/loginpage"
import Homepage from "./component/homepage"
import Adddata from "./component/adddata";
import Editpage from "./component/editpage";


const router = createBrowserRouter([

    {path:'',element:<Registerpage></Registerpage>},
    {path:'/loginpage',element:<Loginpage></Loginpage>},
    {path:'/homepage',element:<Homepage></Homepage>},
    {path:'/adddata',element:<Adddata></Adddata>},
    {path:'/editpage/:id',element:<Editpage></Editpage>}
    
])

export default router;