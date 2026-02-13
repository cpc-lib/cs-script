//类组件的父子传值
import {Component} from 'react'

class Son extends Component {
    render() {
        return <>
            <div>子组件{this.props.msg}</div>
            <button onClick={() => this.props.onGetMsg("Send message to parent")}>sendMsgToParent</button>
        </>
    }
}

class Parent extends Component {
    state = {
        msg: "this is parent msg",
        nameSon: ""
    }

    getSonMsg = (sonMsg) => {
        console.log(sonMsg);
        //使用setState更新状态
        this.setState({
            nameSon: sonMsg
        })
    }

    render() {
        return <div>父组件
            <Son msg={this.state.msg} onGetMsg={this.getSonMsg}></Son>
            {this.state.nameSon}
        </div>
    }
}

function App25() {
    return (
        <Parent/>
    )
}

export default App25
