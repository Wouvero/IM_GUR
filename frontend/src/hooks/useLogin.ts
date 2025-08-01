import {fetchUser, login} from "@api/auth";
import {useState} from "react";
import useAuth from "@hooks/useAuth.ts";
import {useLocation, useNavigate} from "react-router";
import type {AxiosError} from "axios";


const useLogin = () => {
    const {setAuth} = useAuth()

    const navigate = useNavigate()
    const location= useLocation()
    const from = location.state?.from?.pathname || "/"

    const [username, setUsername] = useState<string>("patrikdrab75@gmail.com")
    const [password, setPassword] = useState<string>("112358")

    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [formErrors, setFormErrors] = useState({ username: "", password: "" });

    // Validation helpers
    const validateInputs = (): boolean => {
        const errors = { username: "", password: "" };
        let isValid = true;

        if (!username.trim()) {
            errors.username = "Email or username is required.";
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username)) {
            errors.username = "Enter a valid email address.";
            isValid = false;
        }

        if (!password.trim()) {
            errors.password = "Password is required.";
            isValid = false;
        } else if (password.length < 6) {
            errors.password = "Password must be at least 6 characters.";
            isValid = false;
        }

        setFormErrors(errors);
        return isValid;
    };

    // Handle form submit
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMsg(null);

        if (!validateInputs()) return;

        try {
            // 1. Login request
            const loginResponse = await login(username, password)

            const { jwt: accessToken, user } = loginResponse;

            // 2. Fetch full user info
            const fetchUserResponse = await fetchUser(user.id)

            setAuth({
                user: {
                    id: user.id,
                    documentId: user.documentId,
                    username: user.username,
                    email: user.email,
                    avatar: fetchUserResponse.avatar,
                },
                accessToken,
            });

            navigate(from, { replace: true });
        } catch (err) {
            const error = err as AxiosError;
            if (!error.response) {
                setErrorMsg("No server response. Please try again later.");
            } else if (error.response.status === 400) {
                setErrorMsg("Missing or invalid credentials.");
            } else if (error.response.status === 401) {
                setErrorMsg("Unauthorized. Check your username or password.");
            } else {
                setErrorMsg("Login failed. Try again later.");
            }
        }
    };

    return {username, setUsername, password, setPassword, errorMsg, formErrors, handleSubmit}
}

export default useLogin