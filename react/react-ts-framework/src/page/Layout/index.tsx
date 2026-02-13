import {Layout, Menu, message, Popconfirm} from 'antd'
import {DiffOutlined, EditOutlined, HomeOutlined, LogoutOutlined} from '@ant-design/icons'
import {Outlet, useLocation, useNavigate} from 'react-router-dom'
import * as React from 'react';
import {useEffect} from 'react';
import {clearUserInfo, fetchUserInfo, selectUserInfo} from '@/store/module/user'
import {useAppDispatch, useAppSelector} from "@/hooks";
import './index.scss'

interface Route {
    key: string
}


const {Header, Sider} = Layout

//menu
const items = [{
    label: '首页', key: '/', icon: <HomeOutlined/>,
}, {
    label: '文章管理', key: '/article', icon: <DiffOutlined/>,
}, {
    label: '创建文章', key: '/publish', icon: <EditOutlined/>,
},]

const GeekLayout: React.FC = () => {

    //使用useEffect获取用户信息
    const dispatch = useAppDispatch()

    const {name} = useAppSelector(selectUserInfo)


    //非antd属性
    useEffect(() => {
        dispatch(fetchUserInfo())
    }, [dispatch]) //依赖项

    const confirm = (e?: React.MouseEvent<HTMLElement>) => {
        console.log(e);
        dispatch(clearUserInfo())
        message.success('退出登录成功');
        //回到登录页面
        navigate("/login")
    };
    const cancel = (e?: React.MouseEvent<HTMLElement>) => {
        console.log(e);
        message.error('Click on No');
    };


    //跳转路由
    const navigate = useNavigate()
    const menuClickHandler = (route: Route) => {
        navigate(route.key)
    }


    //获取路由地址高亮设置
    const location = useLocation()
    const selectedKey = location.pathname


    return (
        <Layout>
            <Header className="header">
                <div className="logo"/>
                <div className="user-info">
                    <span className="user-name">{name}</span>
                    <span className="user-logout">
            <Popconfirm onConfirm={confirm} onCancel={cancel} title="是否确认退出？" okText="退出" cancelText="取消">
              <LogoutOutlined/> 退出
            </Popconfirm>
          </span>
                </div>
            </Header>
            <Layout>
                <Sider width={200} className="site-layout-background">
                    <Menu
                        mode="inline"
                        theme="dark"
                        selectedKeys={[selectedKey]}
                        items={items}
                        style={{height: '100%', borderRight: 0}}
                        onClick={menuClickHandler}></Menu>
                </Sider>
                <Layout className="layout-content" style={{padding: 20}}>
                    {/*二级路由出口*/}
                    <Outlet/>
                </Layout>
            </Layout>
        </Layout>)
}
export default GeekLayout
