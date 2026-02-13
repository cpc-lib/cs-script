//useCallback 是一个允许你在多次渲染中缓存函数的 React Hook。
import {memo, useCallback, useState} from 'react'

const Input = memo(function Input({onChange}) {
    //组件不会重新渲染
    console.log('子组件重新渲染了')
    return (<input type="text" onChange={(e) => onChange(e.target.value)}/>)
})

function App20() {
    //const changeHandler = (value) => console.log(value)
    //确保稳定引用
    const changeHandler = useCallback(
        (value) => console.log(value)
        , []);
    const [count, setCount] = useState(0)
    return (
        <div>
            <Input onChange={changeHandler}></Input>
            <button onClick={() => setCount(count + 1)}>{count}</button>
        </div>
    )
}

export default App20
