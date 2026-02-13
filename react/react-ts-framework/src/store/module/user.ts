import {createSlice, PayloadAction} from '@reduxjs/toolkit'
import {clearToken, getToken, setToken} from "@/util/token"
import type {LoginParam} from "@/api/user";
import {getProfile, login} from "@/api/user"
import type {AppDispatch, RootState} from '@/store'

interface UserInfo {
    id: string,
    photo: string,
    name: string,
    gender: number,
    birthday: string,
    intro: string
}

interface UserState {
    token: string,
    userInfo: UserInfo
}

const initialState: UserState = {
    token: getToken() || '',
    userInfo: {
        id: '',
        photo: '',
        name: '',
        gender: 0,
        birthday: '',
        intro: ''
    }
}


const userStore = createSlice({
    name: 'user', // 数据状态
    initialState, // 同步修改方法
    reducers: {
        setUserToken(state, action: PayloadAction<string>) {
            state.token = action.payload
            setToken(action.payload)
        },
        setUserInfo(state, action: PayloadAction<UserInfo>) {
            console.log(action.payload)
            state.userInfo = action.payload
        },
        clearUserInfo(state) {
            state.token = ''
            state.userInfo = {
                id: '',
                photo: '',
                name: '',
                gender: 0,
                birthday: '',
                intro: ''
            }
            clearToken()
        }
    }
})


// 解构出actionCreater
const {setUserInfo, setUserToken, clearUserInfo} = userStore.actions


// 异步方法-登录
const fetchLogin = (loginForm: LoginParam) => {
    return async (dispatch: AppDispatch) => {
        const res = await login(loginForm)
        dispatch(setUserToken(res.data.data.token))
    }
}

//异步方法 调用接口获取用户信息
const fetchUserInfo = () => {
    return async (dispatch: AppDispatch) => {
        const res = await getProfile()
        dispatch(setUserInfo(res.data.data))
    }
}

// 获取reducer函数
const userReducer = userStore.reducer

export {fetchLogin, fetchUserInfo, clearUserInfo}

//选择用户
export const selectUserInfo = (state: RootState) => state.user.userInfo

export default userReducer
