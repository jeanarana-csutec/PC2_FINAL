import {createContext} from 'react'
import * as tipos from '../types/type'

const AuthContext = createContext<tipos.AuthContextType | undefined> (undefined);

export default AuthContext;