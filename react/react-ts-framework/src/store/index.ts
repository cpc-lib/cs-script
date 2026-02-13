import {configureStore} from '@reduxjs/toolkit'
import counterReducer from '@/store/module/couter';
import userReducer from '@/store/module/user';

const store = configureStore({
    reducer: {
        counter:counterReducer,
        user:userReducer
    }
})

// 从 store 本身推断出 `RootState` 和 `AppDispatch` 类型
export type RootState = ReturnType<typeof store.getState>
// 推断出类型: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch

export default store
