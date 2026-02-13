import "./index.scss"
import React from 'react';

//jsx what is jsx?
const message = "Hello world!"


function getComment() {
    return "我喜欢你"
}


const list = [{
    id: 1000, name: "语文"
}, {
    id: 1001, name: "数学"
}, {
    id: 1002, name: "英语"
}]

const flag = true

const loading = true


//属性值传递调用方法
function getArticleJSX(count) {
    if ((count % 3) === 0) {
        return <div>无图模式模版</div>
    } else if ((count % 3) === 1) {
        return <div>单图模式模版</div>
    } else if ((count % 3) === 2) {
        return <div>三图模式模版</div>
    }
}


function Button() {
    return <button onClick={callback}>click me</button>
}

function callback() {
    console.log("Hello world!");
}

function App1() {
    const [count, setCount] = React.useState(0)
    const [cnt, setCnt] = React.useState(0)
    const [form, setForm] = React.useState({
        name: "Rocket"
    })
    const handleChangeName = () => {
        if (cnt % 2 === 0) {
            //form表单的重新赋值处理方式
            setForm({
                ...form, name: "Zhangsan"
            })
        } else {
            setForm({
                ...form, name: "Lisi"
            })
        }
        //关键操作,否则不会起作用
        setCnt(cnt + 1)
    }
    return (<div>
        <ul>
            <li>
                {message}
            </li>
            <li>
                {getComment()}
            </li>
            <li>
                {"Why react?"}
            </li>
        </ul>
        {/*for循环遍历*/}
        <ul>{list.map(item => <li key={item.id}>{item.name}</li>)}</ul>
        <ul>
            <input readOnly type='radio' checked value={list[0].id}/>{list[0].name}
        </ul>
        {/*条件渲染*/}
        <>
            {flag && <div>this is div</div>}
            {loading ? <div>loading...</div> : <div>this is div</div>}
        </>
        {/*样式引入*/}
        <div style={{backgroundColor: "pink", fontSize: "16px", padding: "10px", marginTop: "10px"}}>
            {getArticleJSX(count)}
        </div>
        <div className="foo">
            {getArticleJSX(count)}
        </div>
        <div>
            <Button/>
        </div>
        <div>
            <button onClick={() => setCount(count + 1)}>{count}</button>
        </div>
        <div>
        </div>
        <div>
            <button>{cnt}</button>
            {/*调用函数*/}
            <button onClick={handleChangeName}>1-{form.name}</button>
            <button onClick={callback}>2-{form.name}</button>
        </div>
    </div>);
}

export default App1;
