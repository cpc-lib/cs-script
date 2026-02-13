// 封装自定义Hook
// 问题: 布尔切换的逻辑 当前组件耦合在一起的 不方便复用
// 解决思路: 自定义hook
import {useEffect, useState} from "react"

//1.
function useToggle() {
    // 可复用的逻辑代码
    const [value, setValue] = useState(true)
    //2
    const toggle = () => setValue(!value)
    // 3.哪些状态和回调函数需要在其他组件中使用 return
    return {
        value,
        toggle
    }
}


function MyTimer() {
    // 1. 渲染时开启一个定时器
    useEffect(() => {
        const timer = setInterval(() => {
            console.log('定时器执行中...', new Date())
        }, 1000)

        return () => {
            // 清除副作用(组件卸载时)
            clearInterval(timer)
        }
    }, [])
    return <div>this is div</div>
}

// 封装自定义hook函数步骤
// 1.声明一个以use打头的函数 比如useToggle()
// 2.在函数体内封装可复用的逻辑（只要是可复用的逻辑）
// 3.把组件中用到的状态或者回调return出去（以对象或者数组）
// 4.在哪个组件中要用到这个逻辑，就执行这个函数，解构出来状态和回调进行使用
function App() {
    //4.解构出状态和回调
    const {value, toggle} = useToggle()
    return (
        <div>
            {value && <MyTimer/>}
            <button onClick={toggle}>toggle</button>
        </div>
    )
}

export default App
