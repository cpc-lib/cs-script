import {useMemo, useState} from 'react'
//useMemo的作用:在组件每次重新渲染的时候缓存计算的结果
//count2的变化不影响result的结果，需要使用useMemo进行对结果缓存，只有count1变化重新计算result
//减少子组件无关项导致页面的重新绘制
function fib(n) {
    console.log("计算函数执行了")
    if (n < 3) return 1
    return fib(n - 2) + fib(n - 1)
}

export default function App17() {
    const [count1, setCount1] = useState(0)
    const [count2, setCount2] = useState(0)

    const result = useMemo(() => {
        return fib(count1)
    }, [count1])

    // const result = fib(count1)

    console.log('组件重新渲染了')
    return (<div>
        <div>
            <button onClick={() => setCount1(count1 + 1)}>change count1:{count1}</button>
        </div>
        <div>
            <button onClick={() => setCount2(count2 + 1)}>change count2:{count2}</button>
        </div>
        <div>
            {result}
        </div>
    </div>)
}

