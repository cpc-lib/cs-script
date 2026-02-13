import {createBrowserRouter} from 'react-router-dom'
import Login from "@/page/Login"
import Layout from "@/page/Layout"
import Counter from "@/page/Counter"
import AuthRoute from "@/component/AuthRoute";
import {lazy, Suspense} from 'react'

const Home = lazy(() => import('@/page/Home'))
const Article = lazy(() => import('@/page/Article'))
const Publish = lazy(() => import('@/page/Publish/index.jsx'))


const router = createBrowserRouter([
        {
            path: '/',
            element: <AuthRoute><Layout/></AuthRoute>,
            children: [{
                index: true,
                element: <Suspense fallback={'loading'}><Home/></Suspense>,
            }, {
                path: 'article',
                element: <Suspense fallback={'loading'}><Article/></Suspense>,
            }, {
                path: 'publish',
                element: <Suspense fallback={'loading'}><Publish/></Suspense>,
            },]
        }, {
            path: '/login', element: <Login/>,
        }, {
            path: '/couter', element: <Counter/>
        }
    ]
);

export default router
