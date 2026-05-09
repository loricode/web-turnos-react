import { FloatingInput } from "../../components/inputs/FloatingInput";
import { useLogin } from "../../hook/useLogin";

export default function LoginPage() {

    const { handleChange, handleLogin } = useLogin();

    return (
        <>
            <FloatingInput value="" name="email" label="Email" onChange={handleChange} />
            <FloatingInput value="" name="password" label="Password" type="password" onChange={handleChange} />

            <button onClick={handleLogin}>Login</button>
        </>
    );
}