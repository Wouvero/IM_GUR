import axios from "@api/axios.ts";
import type {User} from "@models/User.ts";

type LoginResponse = {
    jwt: string;
    user: User
};

export const login = async (username: string, password: string, signal?: AbortSignal) => {
    const loginResponse = await axios.post<LoginResponse>(
        "/api/auth/local",
        JSON.stringify({ identifier: username, password }),
        {
            headers: { "Content-Type": "application/json" },
            withCredentials: true,
            signal,
        },
    );

    return loginResponse.data
}


export const fetchUser = async (userId: number, signal?: AbortSignal) => {
    const userResponse = await axios.get<User>(`/api/users/${userId}`, {
        params: { populate: "avatar" },
        signal
    });
    return userResponse.data
}