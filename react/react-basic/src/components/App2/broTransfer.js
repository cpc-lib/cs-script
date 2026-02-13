import {useState} from 'react'

//兄弟节点->基于son->father father->son
function A({onGetAName}) {
    const name = 'this is A name'
    return (
        <div>
            {/* 调用父组件的函数 */}
            this is A component,
            <button onClick={() => onGetAName(name)}>send</button>
        </div>
    )
}

function B({name}) {
    return (
        <div>
            this is B component,
            <div>{name}</div>
        </div>
    )
}

function App203() {

    //兄弟节点传值(父组件定义nameA变量)
    const [nameA, setNameA] = useState('')

    const getAName = (nameA) => {
        setNameA(nameA)
    }

    return (
        <>
            {/*通过父节点兄弟节点进行通信*/}
            <div>
                this is App
                {/* 传递父组件中的函数到子组件 */}
                <A onGetAName={getAName}/>
                <B name={nameA}/>
            </div>
        </>
    )
}

export default App203;
