//useImperativeHandle 使用ref暴露子节点的方法给父组件
import {forwardRef, useImperativeHandle, useRef} from 'react'


const Son = forwardRef((props, ref) => {
    const inputRef = useRef(null)
    const focusHandler = () => {
        const inputValue = inputRef.current.value
        if (inputValue) {
            window.location.href = inputValue
        } else {
            inputRef.current.focus()
        }
    }
    //暴露子组件的方法给父组件调用
    useImperativeHandle(ref, () => {
        return {
            focusHandler
        }
    })
    return <input type="text" ref={inputRef}/>
})


function App22() {
    const sonRef = useRef(null)
    const showRef = () => {
        // console.log(sonRef.current)
        sonRef.current.focusHandler()
    }
    return (
        <div>
            <Son ref={sonRef}/>
            <button onClick={showRef}>focus</button>
        </div>
    )
}

export default App22

