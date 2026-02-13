import {createContext, useContext} from 'react'

//上下文
const MsgContext = createContext("");

function A() {
    return (<div>
        this is A1 component
        <B/>
    </div>)
}

function B() {
    //需要解构处理
    const {name,age} = useContext(MsgContext)
    return (<div>
        this is B1 component,
        <div style={{color: "hotpink",fontSize:"26px"}}>{name}->{age}</div>
    </div>)
}

function App204() {

    const topMsg = {name:"Lisi",age:18}

    return (<>
        {/* 跨层组件通信 */}
        <div>
            {/* 2. 在顶层组件 通过Provider组件提供数据 */}
            <MsgContext.Provider value={topMsg}>
                this is App
                <A/>
            </MsgContext.Provider>
        </div>
    </>)
}

export default App204;
