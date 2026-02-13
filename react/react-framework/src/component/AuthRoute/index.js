import {getToken} from '@/util/token'
import {Navigate} from 'react-router-dom'
//children用于接受任意的子组件
const AuthRoute = ({children}) => {
    const isToken = getToken()
    if (isToken) {
        return <>{children}</>
    } else {
        return <Navigate to="/login" replace/>
    }
}

export default AuthRoute
