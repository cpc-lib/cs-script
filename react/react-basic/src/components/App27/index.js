//类组件的父子传值
import {Component} from 'react'

class A extends Component {
    render() {
        return <>
            <div>Component A {this.props.msg}</div>
            <button onClick={() => this.props.onGetMsg("Component A")}>sendMsgToParent</button>
        </>
    }
}

class B extends Component {
    render() {
        return <>
            <div>B Component {this.props.title}</div>
        </>
    }
}

class Parent extends Component {
    state = {
        msg: "this is parent msg",
        message: ""
    }

    getSonMsg = (sonMsg) => {
        console.log(sonMsg)
        this.setState({
                message: sonMsg
            }
        )
    }

    render() {
        return <div>
            <A msg={this.state.msg} onGetMsg={this.getSonMsg}></A>
            <B title={this.state.message}></B>
        </div>
    }
}

function App27() {
    return (
        <Parent/>
    )
}

export default App27
