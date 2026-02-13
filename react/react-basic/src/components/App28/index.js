//类组件的父子传值
import {Component, createContext} from 'react'

const MsgContext = createContext("");

class A extends Component {
    render() {
        return <>
            <div>Component A</div>
            <B/>
        </>
    }
}

class B extends Component {
    static contextType = MsgContext

    render() {
        return <>
            <div style={{color: "red", fontSize: "26px"}}>{this.context.topMsg}</div>
        </>
    }
}

class Parent extends Component {
    render() {
        const topMsg = 'This is top app message';
        return <div>
            {/* 2. 在顶层组件 通过Provider组件提供数据 */}
            <MsgContext.Provider value={{topMsg}}>
                Never settle!
                <A/>
            </MsgContext.Provider>
        </div>
    }
}

function App28() {
    return (
        <Parent/>
    )
}

export default App28
