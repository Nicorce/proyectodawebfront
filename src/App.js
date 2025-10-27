import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import "./App.css"; 

function App() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate(); 

    const handleLogin = () => {
        
        if (username && password) {
            
            if (username === "gestor" && password === "gestor") {
                navigate("/iniciogestor"); // Redirige al gestor
            } else {
                navigate("/inicio"); // Redirige al usuario normal
            }
        } else {
            // Muestra un mensaje si faltan campos
            alert("Por favor, complete ambos campos.");
        }
    };

    return (
        <div className="App">
            <header>
                <h1>CityBike</h1>
            </header>
            
            <form>
                <h2>Login</h2>
                <label htmlFor="username" className="form-label">Usuario</label>
                <input 
                    type="text" 
                    className="form-control" 
                    id="username" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    required 
                />

                <label htmlFor="password" className="form-label">Contraseña</label>
                <input 
                    type="password" 
                    className="form-control" 
                    id="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                />

                <button 
                    type="button" 
                    className="btn btn-primary w-100" 
                    onClick={() => navigate("/inicio")}
                >
                    Iniciar Sesión
                </button>
                <p>Y si no está registrado, registrese a continuación</p>
                <button 
                    type="button" 
                    className="btn btn-primary w-100" 
                    onClick={() => navigate("/registro")} // Redirige a registro
                >
                    Registro
                </button>
            </form>
        </div>
    );
}

export default App;
