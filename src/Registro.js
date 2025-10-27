import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './estilos_registro.css'; 

function Registro() {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [correo, setCorreo] = useState("");
    const [telefono, setTelefono] = useState("");
    const [direccion, setDireccion] = useState("");
    const [role, setRole] = useState("user");
    
    const navigate = useNavigate(); 

    const handleSubmit = (e) => {
        e.preventDefault();
        
        alert('Formulario de registro enviado.');
        
        
        navigate('/'); // Redirige a la página de login
    };

    return (
        <div className="form-container">
            <form onSubmit={handleSubmit}>
                <h2>Registro</h2>
                
                <label htmlFor="name" className="form-label">Nombre Completo</label>
                <input
                    type="text"
                    className="form-control"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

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

                <label htmlFor="correo" className="form-label">Correo</label>
                <input
                    type="email"
                    className="form-control"
                    id="correo"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    required
                />

                <label htmlFor="telefono" className="form-label">Telefono</label>
                <input
                    type="text"
                    className="form-control"
                    id="telefono"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    pattern="\d{9}"
                    required
                />

                <label htmlFor="direccion" className="form-label">Direccion</label>
                <input
                    type="text"
                    className="form-control"
                    id="direccion"
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                    required
                />

                <label htmlFor="role" className="form-label">Eres</label>
                <select
                    className="form-select"
                    id="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                >
                    <option value="user">Usuario</option>
                    <option value="manager">Gestor</option>
                </select>

                <button 
                    type="button" 
                    className="btn btn-primary w-100" 
                    onClick={() => navigate("/")} // Redirige a registro
                >
                    Registrar
                </button>

            </form>
        </div>
    );
}

export default Registro;