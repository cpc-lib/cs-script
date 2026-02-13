import {forwardRef, useEffect, useRef, useState} from 'react'
//自动类型推导
//场景：明确初始值
//导入css样式
import "./App.css"
//泛型
type User = {
    name: string,
    age: number
}

type Dept = {
    name: string,
    id: string
}

//prop与TypeScripte

type Props = {
    className: string,
    title?: string,
    //内置ReactNode类型
    children: React.ReactNode
}

//调用子函数指定参数类型
type Params = {
    onGetMsg?: (msg: string) => void
}


//useRef与TypeScript
//forwardRef与TypeScript
//1.获取dom
//2.稳定引用的存储器(定时器管理)


function Son(params: Params) {
    const {onGetMsg} = params
    const clickHandler = () => {
        //守卫
        onGetMsg?.('You son of  a bitch')
    }
    return <button onClick={clickHandler}>This is son component</button>
}


function Button(props: Props) {
    const {className, title, children} = props
    return <button className={className} title={title}>{children}</button>
}


//2.稳定引用的存储器(定时器管理)
function Timer() {
    //稳定的引用存储器-定时器管理
    const timerRef = useRef<number | undefined>(undefined);

    useEffect(() => {
        timerRef.current = setInterval(() => {
            console.log("Hi!")
        }, 1000)

        //清除定时器
        return () => clearInterval(timerRef.current)
    }, [])

    return <div>timer</div>
}

type Iprops = {
    defaultValue: string
}

const Input = forwardRef<HTMLInputElement, Iprops>((props, ref) => {
    const [inputValue, setInputValue] = useState(props.defaultValue)
    //时间监听重新设置inputValue内容
    return <input type="text" value={inputValue} ref={ref} onChange={(e) => setInputValue(e.target.value)}/>
})


function App() {

    const [count, setCount] = useState(0)

    //函数
    const [user, setUser] = useState<User>(() => ({
            name: "Jack",
            age: 18
        })
    )

    //函数
    const changeUser = () => {
        const times = count + 1
        setCount(count + 1)
        if (times % 2 === 0) {
            setUser({
                name: "Jack",
                age: 18
            })
        } else {
            setUser(() => ({
                name: "John Snow",
                age: 18
            }))
        }

    }

    const [dept, setDept] = useState<Dept | null>(null)

    const clickHandler = () => {
        const times = count + 1
        setCount(count + 1)
        if (times % 2 === 0) {
            setDept(() => ({
                name: "研发部门",
                id: "1001"
            }))
        } else {
            setDept({
                name: "财务部门",
                id: "1000"
            })
        }

    }

    const msgHandler = (msg: string) => {
        window.alert(msg)
    }

    //1.获取dom
    const domRef = useRef<HTMLInputElement>(null)

    const showRef = () => {
        console.log(domRef)
        if (domRef.current?.value) {
            const url = domRef.current?.value;
            window.location.href = url
        } else {
            domRef.current?.focus()
        }
    }


    const [show, setShow] = useState<boolean>(true)

    const toggleHandler = () => {
        setShow(!show)
    }


    return (
        <>
            <button onClick={() => setCount(count + 1)}>{count}</button>
            <button onClick={changeUser}>{user.name}-{user.age}</button>
            {/*类型守卫*/}
            <button onClick={clickHandler}>{dept?.id}-{dept?.name}</button>
            <Button className="test" title="Hello world!">
                <span className='innerClass'>Hello!</span>
            </Button>
            <Son onGetMsg={(msg) => console.log(msg)}/>
            <Son onGetMsg={msgHandler}/>
            <div>
                {/*<input ref={domRef}/>*/}
                <Input defaultValue="https://www.cgtn.com" ref={domRef}/>
                <button onClick={showRef}>focus</button>
            </div>
            <div>
                {show && <Timer/>}
                <button onClick={toggleHandler}>Toggle</button>
            </div>
        </>
    )
}

export default App
