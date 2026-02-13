//类组件的基本使用
import {Component} from 'react'

class Counter extends Component {
    //定义状态量
    state = {
        count: 0
    }

    //事件回调
    clickAddHandler = () => {
        console.log("add clicked")
        this.setState({
            count: this.state.count + 1
        })
    }

    clickMinusHandler = () => {
        console.log("minus clicked")
        this.setState({
            count: this.state.count - 1
        })
    }

    //ui模板（jsx）
    render() {
        return <div>
            <button onClick={this.clickAddHandler} style={{height: "20px", marginRight: "10px"}}>+</button>
            {this.state.count}
            <button onClick={this.clickMinusHandler} style={{height: "20px", marginLeft: "10px"}}>-</button>
        </div>
    }
}

function App23() {
    return (
        <div>
            <Counter/>
        </div>
    )
}

export default App23
