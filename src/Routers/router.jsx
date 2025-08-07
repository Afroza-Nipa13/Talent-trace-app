import { createBrowserRouter } from "react-router";
import MainLayOuts from "../layouts/MainLayOuts";
import MyProfile from "../Pages/MyProfile";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import PrivetRouts from "../Provider/PrivetRouts";
import JobDetails from "../Pages/JobDetails";

import JobCategory from "../Components/JobCategory";
import Home from "../Components/Home";
import Loading from "../Pages/Loading";
import Error from "../Pages/Error";



const router= createBrowserRouter([
    {
        path:'/',
        element:<MainLayOuts></MainLayOuts>,
        children:
        [   {index:true, element:<Home></Home>},
            { path: '/login', element:<Login></Login>},
            { path:'/register', element: <Register></Register>},
            { path:'/my-profile', element:<PrivetRouts><MyProfile></MyProfile></PrivetRouts>},
            {path:'/job-categories',element:<JobCategory></JobCategory>},
            {path:'/job-details/:id',
            element:<PrivetRouts><JobDetails></JobDetails></PrivetRouts>,
            hydrateFallbackElement:<Loading></Loading>,
            loader:()=>fetch('/jobs.json')   },
           
        ]
    },
    {
        path:'/*',
        element:<Error></Error>
    }
])

export default router;
