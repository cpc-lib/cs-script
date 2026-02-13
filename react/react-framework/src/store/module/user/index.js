import {createSlice} from '@reduxjs/toolkit'
import {clearToken, getToken, setToken} from "@/util/token"
import {getProfile, login} from "@/api/user"

const userStore = createSlice({
    name: 'user', // 数据状态
    initialState: {
        token: getToken() || '', userInfo: {}
    }, // 同步修改方法
    reducers: {
        setUserToken(state, action) {
            state.token = action.payload
            setToken(action.payload)
        }, setUserInfo(state, action) {
            state.userInfo = action.payload
        }, clearUserInfo(state) {
            state.token = ''
            state.userInfo = {}
            clearToken()
        }
    }
})

// 解构出actionCreater
const {setUserInfo, setUserToken, clearUserInfo} = userStore.actions

// 获取reducer函数
const userReducer = userStore.reducer

// 异步方法-登录
const fetchLogin = (loginForm) => {
    return async (dispatch) => {
        const res = await login(loginForm)
        dispatch(setUserToken(res.data.token))
    }
}

//异步方法 调用接口获取用户信息
const fetchUserInfo = () => {
    return async (dispatch) => {
        const res = await getProfile()
        dispatch(setUserInfo(res.data))
    }
}


export {fetchLogin, fetchUserInfo, clearUserInfo}

export default userReducer
