import App from "../App"
import MyRouter from "../components/MyRouter"
import MyErrorPage from "../views/error-page"
import Music from "../components/media/Music"
import Movie from "../components/media/Movie"

import {
    createBrowserRouter
} from "react-router-dom"
//声明路由
const router = createBrowserRouter([
    {
        path: "/",
        element: <MyRouter/>,
        errorElement:<MyErrorPage/>
    },
    {
        path:"/bg",
        element:<App/>,
        errorElement:<MyErrorPage/>,
        children:[{
            path: 'movie',
            element:<Movie/>,
        },{
            index:true,
            element:<Music/>,
        }]
    },
    {
        path:"*",
        element:<MyErrorPage/>,
        errorElement:<MyErrorPage/>
    },
]);
export default router
