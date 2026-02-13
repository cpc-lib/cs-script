import {useEffect, useRef, useState} from 'react'
import './index.scss'
// import avatar from '../../images/bozai.png'
import classNames from 'classnames'
import dayjs from 'dayjs'
import _ from 'lodash'
import {v4 as uuidv4} from 'uuid';
import axios from 'axios'

/**
 * how to render a new array
 https://zh-hans.react.dev/learn/updating-arrays-in-state
 * 评论列表的渲染和操作
 *
 * 1. 根据状态渲染评论列表
 * 2. 删除评论
 */
//1. 使用请求接口的方式获取评论列表并渲染
//2. 使用自定义Hook函数封装数据请求的逻辑
//3. 把评论中的每一项抽象成一个独立的组件实现渲染

const profile = "http://143.92.51.6:39000/test/react.jpg"
// 当前登录用户信息
const user = {
    // 用户id
    uid: '30009257', // 用户头像
    avatar: profile, // 用户昵称
    uname: 'Arhi',
}


/**
 * 导航 Tab 的渲染和操作
 *
 * 1. 渲染导航 Tab 和高亮
 * 2. 评论列表排序
 *  最热 => 喜欢数量降序
 *  最新 => 创建时间降序
 */

// 导航 Tab 数组
const tabs = [{type: 'hot', text: '最热'}, {type: 'time', text: '最新'},]

//数据封装hook
function useGetList() {
    const [list, setList] = useState([])

    useEffect(() => {
        async function getList() {
            const res = await axios.get('http://localhost:3004/list')
            setList(res.data)
        }

        getList()
    }, [])

    return [list, setList]
}

//ui组件
function Item({item, onDel}) {
    return (<div className="reply-item">
        {/* 头像 */}
        <div className="root-reply-avatar">
            <div className="bili-avatar">
                <img
                    className="bili-avatar-img"
                    src={item.user.avatar}
                    alt=""
                />
            </div>
        </div>
        <div className="content-wrap">
            {/* 用户名 */}
            <div className="user-info">
                <div className="user-name">{item.user.uname}</div>
            </div>
            {/* 评论内容 */}
            <div className="root-reply">
                <span className="reply-content">{item.content}</span>
                <div className="reply-info">
                    {/* 评论时间 */}
                    <span className="reply-time">{item.ctime}</span>
                    {/* 评论数量 */}
                    <span className="reply-time">点赞数:{item.like}</span>
                    {user.uid === item.user.uid && (<span
                        className="delete-btn"
                        onClick={() => onDel(item.rpid)}
                    >删除</span>)}
                </div>
            </div>
        </div>
    </div>)
}

function TabBar({item, onToggle, activeTab}) {
    return (<div
            key={item.type}
            className={classNames('nav-item', {active: activeTab === item.type})}
            onClick={() => onToggle(item.type)}
        >{item.text}
        </div>)
}

const App6 = () => {

    //自定义hook
    const [list, setList] = useGetList();

    //当前选中的tab
    const [activeTab, setActiveTab] = useState('hot');

    //文本框的内容
    const [value, setValue] = useState('')

    const inputRef = useRef(null)

    // tab 高亮切换
    const onToggle = (type) => {
        setActiveTab(type)
        if (type === 'time') {
            // 按照时间降序排序
            // orderBy(对谁进行排序, 按照谁来排, 顺序)
            setList(_.orderBy(list, 'ctime', 'desc'))
        } else {
            // 按照喜欢数量降序排序
            setList(_.orderBy(list, 'like', 'desc'))
        }
    }

    // 删除评论
    const onDelete = rpid => {
        // 如果要删除数组中的元素，需要调用 filter 方法，并且一定要调用 setList 才能更新状态
        setList(list.filter(item => item.rpid !== rpid))
    }

    //input数据绑定
    const changeHandler = (e) => {
        setValue(e.target.value)
    }

    //组件绑定
    const publishHandler = () => {
        const inputValue = inputRef.current.value;
        if (Boolean(inputValue)) {
            //对象修改方式
            setList([...list, {
                rpid: uuidv4(), user: {
                    uid: '30009257', avatar:profile, uname: 'Arhi',
                }, content: inputValue, ctime: dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss'), like: 66,
            }])
            setValue('')
            //进行聚焦
            //inputRef.current.focus()
        } else {
            //进行聚焦
            inputRef.current.focus()
        }
    }


    return (<div className="app">
        {/* 导航 Tab */}
        <div className="reply-navigation">
            <ul className="nav-bar">
                <li className="nav-title">
                    <span className="nav-title-text">评论</span>
                    {/* 评论数量 */}
                    <span className="total-reply">{list.length}</span>
                </li>
                <li className="nav-sort">
                    {/* 高亮类名： active */}
                    {tabs.map(item => <TabBar activeTab={activeTab} item={item} key={item.type} onToggle={onToggle}/>)}
                </li>
            </ul>
        </div>

        <div className="reply-wrap">
            {/* 发表评论 */}
            <div className="box-normal">
                {/* 当前用户头像 */}
                <div className="reply-box-avatar">
                    <div className="bili-avatar">
                        <img className="bili-avatar-img" src={profile} alt="用户头像"/>
                    </div>
                </div>
                <div className="reply-box-wrap">
                    {/* 评论框 */}
                    <textarea
                        className="reply-box-textarea"
                        placeholder="发一条友善的评论"
                        ref={inputRef}
                        value={value}
                        onChange={changeHandler}
                    />
                    {/* 发布按钮 */}
                    <div className="reply-box-send">
                        <div className="send-text" onClick={publishHandler}>发布</div>
                    </div>
                </div>
            </div>


            {/* 评论列表 */}
            <div className="reply-list">
                {/* 评论项 */}
                {list.map(item => <Item key={item.id} item={item} onDel={onDelete}/>)}
            </div>
        </div>
    </div>)
}
export default App6;

