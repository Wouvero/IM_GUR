import {
    createContext,
    type Dispatch,
    type ReactNode,
    type SetStateAction,
    useEffect,
    useState,
} from "react";
import type {User} from "@models/User.ts";


type AuthState = {
    user: User | undefined;
    accessToken: string | undefined;
};

type AuthContextType = {
    auth: AuthState;
    setAuth: Dispatch<SetStateAction<AuthState>>;
    loading: boolean;
    logout: () => void;
};

const defaultAuthState: AuthState = {
    user: undefined,
    accessToken: undefined,
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [auth, setAuth] = useState<AuthState>(defaultAuthState);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedAuth = localStorage.getItem("auth");
        if (storedAuth) {
            try {
                const parsed = JSON.parse(storedAuth);
                setAuth(parsed);
            } catch (e) {
                console.warn("Invalid auth data in localStorage:", e);
                localStorage.removeItem("auth");
            }
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        if (auth.accessToken && auth.user) {
            localStorage.setItem("auth", JSON.stringify(auth));
        } else {
            localStorage.removeItem("auth");
        }
    }, [auth]);

    const logout = () => {
        setAuth(defaultAuthState);
        localStorage.removeItem("auth");
    };

    return (
        <AuthContext.Provider value={{ auth, setAuth, loading, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
