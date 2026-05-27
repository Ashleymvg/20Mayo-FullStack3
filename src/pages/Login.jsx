import { useState } from "react";

import { API_URL_BASE, login, saveLoginSession } from "../service/authService";

function LoginPage(){

    const [credential, setCredential] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")

    async function handleSubmit(event) {
        event.preventDefault()

        if(!credential.trim || !password.trim){
            setMessage("Ingrese usuario/contraseña")
            return
        }

        const response = await login({
            credential,
            password
        })

        saveLoginSession(response)

        setMessage("Login correcto")

    }

    return(
        <main>
            <form onSubmit={handleSubmit} >
                <label>
                    Credenciales
                    <input
                        onChange={(event) => setCredential(event.target.value)}
                        value={credential}
                    />
                </label>
                <label>
                    Password
                    <input
                        onChange={(event) => setPassword(event.target.value)}
                        value={password}
                    />
                </label>

                <button className="" type="submit">
                    Log in
                </button>
            </form>
        </main>
    )
}


export default LoginPage