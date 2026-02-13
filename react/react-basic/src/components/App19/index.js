import {memo, useMemo, useState} from 'react'
//memo的作用:允许组件在props没有改变的情况下跳过渲染
//React组件的默认渲染,只要父组件重新渲染子组件就会重新渲染
//比较机制，对每一个prop使用Object.is比较新值与老值,标识没有变换
//注意对象/数组 比较的时引用地址
//如果此时需要得到稳定的应用使用useMemo->函数使用时无效，需使用useCallback
const MemoSon1 = memo(function Son1({count}) {
    console.log("子组件1重新渲染")
    return (<div>this is son1 {count}</div>)
})

const MemoSon2 = memo(function Son2({list}) {
    console.log("子组件2重新渲染")
    return (<div>this is son2 {list}</div>)
})

const MemoSon3 = memo(function Son3({list}) {
    console.log("子组件3重新渲染")
    return (<div>this is son3 {list}</div>)
})

function App19() {
    const [count, setCount] = useState(0)
    const num = 100
    const list1 = [1, 2, 3]
    const list2 = useMemo(() => {
        return [1, 2, 3]
    }, [])
    return (<div>
        <MemoSon1 count={num}></MemoSon1>
        <MemoSon2 list={list1}></MemoSon2>
        <MemoSon3 list={list2}></MemoSon3>
        <button onClick={() => setCount(count + 1)}>{count}</button>
    </div>)

}

export default App19
