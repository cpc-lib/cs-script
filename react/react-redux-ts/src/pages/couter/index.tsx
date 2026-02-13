import {useAppDispatch, useAppSelector} from '@/hooks'

import {decrement, increment} from '@/store/module/couter'

const Counter=()=> {
    // `state` 参数已正确推断为 `RootState` 类型
    const count = useAppSelector(state => state.counter.value)
    const dispatch = useAppDispatch()

    return (
        <div>
            <div>
                <button
                    aria-label="Decrement value"
                    onClick={() => dispatch(decrement())}
                >-
                </button>
                <span>{count}</span>
                <button
                    aria-label="Increment value"
                    onClick={() => dispatch(increment())}
                >+
                </button>
            </div>
        </div>
    )
}
export default Counter
