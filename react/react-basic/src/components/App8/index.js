import {useEffect, useState} from "react"
import dayjs from 'dayjs'

function Son() {
    const [timeStr,setTimeStr] = useState(null)
    // 1. 渲染时开启一个定时器
    useEffect(() => {
        const timer = setInterval(() => {
            //console.log('定时器执行中...', new Date())
            var time = dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss');
            setTimeStr(time)
        }, 1000)

        return () => {
            // 清除副作用(组件卸载时)
            clearInterval(timer)
        }
    }, [])
    return <div>{timeStr}</div>
}


const App8 = () => {
    // 通过条件渲染模拟组件卸载
    const [show, setShow] = useState(true)
    return (
        <div>
            {show && <Son/>}
            <button onClick={() => setShow(!show)}>卸载或装配Son组件</button>
        </div>
    )
}
export default App8;
