import './login.css'
import logo from '../assets/logo.png'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Login() {
    const [showPassword, setShowPassword] = useState(false)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault()
        try {
            const response = await fetch('http://localhost:5000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    password
                })
            })
            const data = await response.json()
            console.log('Respons login:', data);
            if (!response.ok) {
                alert(data.message)
                return
            }
            localStorage.setItem('id_tenaga_medis', data.id_tenaga_medis);
            localStorage.setItem('nama_tenaga_medis', data.nama_tenaga_medis);
            navigate('/dashboard');
        } catch (error) {
            alert('Tidak dapat terhubung ke server')
        }
    }

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <img src={logo} alt="Hemotrack Logo" className="login-logo"/>
                    <p>Hemodialysis Patient Monitoring System</p>
                </div>
                <form className="login-form" onSubmit={handleLogin}>
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <label htmlFor="password">Password</label>
                    <div className="password-container">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit">Log In</button>
                </form>
            </div>
        </div>
    )
}

export default Login
