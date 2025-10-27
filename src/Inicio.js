import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './estilos_login.css'; 

const CityBike = () => {
    const [selectedServicio, setSelectedServicio] = useState("alquilar");
    const navigate = useNavigate();

    const handleLogout = () => {
        const confirmLogout = window.confirm('¿Quieres cerrar la sesión?');
        if (confirmLogout) {
            alert('¡Sesión cerrada exitosamente!');
            navigate('/login'); // Redirige a la página de login
        }
    };

    const handleServicioChange = (event) => {
        setSelectedServicio(event.target.value);
        console.log('Servicio seleccionado:', event.target.value);
    };

    return (
        <div>
            <div id="header">
                <div id="titulo1">
                    <p>CityBike</p>
                </div>
                <div id="menuheader">
                    <div id="imagen1">
                        <i className="lnr lnr-menu"></i>
                        <i className="lnr lnr-exit" id="exitIcon" onClick={handleLogout}></i>
                        <i className="lnr lnr-user"></i>
                    </div>
                    <div id="menu1">
                        {/* Contenido del menú */}
                    </div>
                </div>
            </div>

            <div id="migasdepan">
                <ul className="breadcrumbs" id="breadcrumbs">
                    <li><a href="#">CityBike</a></li>
                    <li><a href="#">Inicio</a></li>
                </ul>
            </div>

            <div id="opciones">
                <h2>Servicios disponibles:</h2>
                <select id="servicioSelect" value={selectedServicio} onChange={handleServicioChange}>
                    <option value="alquilar">Alquilar</option>
                    <option value="reservar">Reservar</option>
                    <option value="dejar">Dejar bicicleta</option>
                </select>
            </div>

            <div id="contenido">
                <div id="reserva">
                    <p>Para reservar pulse aquí:</p>
                    <div className="reserva_button_container" data-commentid="1"></div>
                </div>
                <div id="alquiler">
                    <p>Para alquilar pulse aquí:</p>
                    <div className="alquiler_button_container" data-commentid="2"></div>
                </div>
                <div id="dejar">
                    <p>Para dejar bicicletas pulse aquí:</p>
                    <div className="dejar_button_container" data-commentid="3"></div>
                </div>
            </div>

            <footer>
                <div><p>CityBike Copyright 2024</p></div>
                <div>
                    <i className="lnr lnr-phone"></i>
                    <p>Teléfono Contacto</p>
                </div>
                <div>
                    <i className="lnr lnr-eye"></i>
                    <p>Politica de privacidad y cookies</p>
                </div>
            </footer>
        </div>
    );
};

export default CityBike;