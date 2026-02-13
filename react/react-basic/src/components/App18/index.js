import {memo, useState} from 'react'
//memo的作用:允许组件在props没有改变的情况下跳过渲染
//React组件的默认渲染方式,只要父组件重新渲染子组件就会重新渲染
function Son() {
    console.log("子组件渲染了")
    return <div>子组件</div>
}

const MemoSon = memo(function Son() {
    console.log("memo子组件渲染了")
    return <div>memo子组件</div>
})


function App18() {
    const [count, setCount] = useState(0)
    return (<>
        <button onClick={() => setCount(count + 1)}>{count}</button>
        <Son></Son>
        <MemoSon></MemoSon>
    </>)
}

export default App18
