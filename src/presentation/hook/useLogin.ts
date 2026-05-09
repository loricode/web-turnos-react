import { useState, type ChangeEvent } from "react";
import { login } from "../../services/authService";
import { useAuthStore } from "../store/auth/useAuthStore";
import { executeWithLoading } from "../shared/executeWithLoading";

export const useLogin = () => {

    const [state, setState] = useState({ email: '', password: '' })

    const handleLogin = async () => {
        const { email, password } = state;
        const user = await executeWithLoading("login",
             () => login(email, password)
        );
        console.log(user);

         useAuthStore.getState().setAuthState({
            email: '',
            fullname: '',
            userId: '667467',
            token: 'bhjgbubuib677vv',
        });

    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setState(prev => ({ ...prev, [name]: value }));
    }

    return { handleLogin, handleChange }
}