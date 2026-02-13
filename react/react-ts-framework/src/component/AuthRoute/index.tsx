import {getToken} from '@/util/token';
import {Navigate} from 'react-router-dom';

export type AuthRouteProp = {
    children: React.ReactNode;
}

const AuthRoute: React.FC<AuthRouteProp> = ({children}) => {
    const isToken = getToken();
    if (isToken) {
        return <>{children}</>;
    } else {
        return <Navigate to="/login" replace/>
    }
};

export default AuthRoute;
