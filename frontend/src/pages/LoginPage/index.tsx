import Logo from "@components/Logo.tsx";
import useLogin from "@hooks/useLogin.ts";


function LoginPage() {
    const {username, setUsername, password, setPassword, errorMsg, formErrors, handleSubmit} = useLogin()

    return (
        <>
            <div className="flex flex-col gap-[90px] justify-center items-center w-full h-[100vh] bg-[#141518]">
                <Logo className="h-[64px]"/>

                <form onSubmit={handleSubmit} className="flex flex-col gap-[15px]">
                    <div className="p-[15px] bg-[#2c2f34] flex flex-col gap-[10px] rounded-[6px]">
                        <input
                            type="text"
                            name="username"
                            placeholder="Username or Email"
                            value={username}
                            maxLength={255}
                            onChange={e => setUsername(e.target.value)}
                            className="w-[320px] h-[32px] px-[10px] py-[5px] bg-[#191919] rounded-[6px] outline-0 border-[1px] border-transparent focus:border-[#1bb76e]"
                        />
                        {formErrors.username && (
                            <span className="text-red-400 text-sm px-[10px]">{formErrors.username}</span>
                        )}

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            maxLength={255}
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className="w-[320px] h-[32px] px-[10px] py-[5px] bg-[#191919] rounded-[6px] outline-0 border-[1px] border-transparent focus:border-[#1bb76e]"
                        />
                        {formErrors.password && (
                            <span className="text-red-400 text-sm px-[10px]">{formErrors.password}</span>
                        )}
                    </div>

                    {errorMsg && (
                        <div className="text-red-500 font-medium text-sm text-center">{errorMsg}</div>
                    )}

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="bg-indigo-700 hover:bg-indigo-600 border-none px-[25px] py-[10px] rounded-[2px] cursor-pointer font-bold text-[14px] text-[#F2F2F2] select-none duration-100 ease-in-out"
                        >
                            Sign in
                        </button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default LoginPage