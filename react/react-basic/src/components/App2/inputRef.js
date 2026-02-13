import {useRef, useState} from 'react'


function App201() {

    const [value, setValue] = useState('啥也不是')

    const changeHandler = (e) => {
        //受控输入框赋值
        console.log(e)
        //componentState 有修改 双向
        setValue(e.target.value)
    }

    //引用
    const inputRef = useRef(null)

    const onChange = () => {
        //非受控输入框赋值
        //输入的内容没有在html标签体中显示 F12查看
        console.log(inputRef.current)//获取组件
        console.log(inputRef.current.value)//获取组件的值
        inputRef.current.value = '你好'
    }

    return (
        <>
            {/* 受控输入框赋值原理使用useState 加事件修改value值 */}
            <input
                type="text"
                value={value}
                onChange={changeHandler}
            />
            <hr/>
            <h4>useRef是React
                提供的一个Hook，它可以用于在函数组件中存储可变值，并且在组件重新渲染时保持不变。useRef的使用场景包括但不限于：</h4>
            <ul>
                <li>1. 访问 DOM 元素：可以使用 `useRef` 来获取并操作 DOM 元素，比如设置焦点、测量元素尺寸等。</li>
                <li>2. 存储任意可变值：可以使用 `useRef` 来存储任意可变值，而不触发组件的重新渲染。</li>
                <li>3. 缓存上一次的值：可以使用 `useRef` 来缓存上一次渲染时的值，比如在 `useEffect` 中对比前后状态的变化
                </li>
                <li> 4. 在自定义 Hook 中共享数据：可以使用 `useRef` 在自定义 Hook
                    中共享数据，使得多个组件可以共享同一个数据源。
                </li>
            </ul>
            {/* 非受控输入框赋值 ref引用,加函数  获取当前组件的值 */}
            <div>
                <input
                    type="text"
                    name='inputRef'
                    ref={inputRef}
                    onChange={onChange}
                />
            </div>
        </>
    )
}

export default App201;
