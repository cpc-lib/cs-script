//forwardRef 使用ref暴露dom节点给父组件
import {forwardRef, useRef} from 'react'


const Son = forwardRef((props, ref) => {
    return <input type="text" ref={ref}/>
})


function App21() {
    const sonRef = useRef(null)
    const showRef = () => {
        console.log(sonRef)
        if (sonRef.current.value) {
            const url = sonRef.current.value;
            window.location.href = url
        } else {
            sonRef.current.focus()
        }
    }
    return (
        <div>
            <Son ref={sonRef}/>
            <button onClick={showRef}>focus</button>
        </div>
    )
}

export default App21

