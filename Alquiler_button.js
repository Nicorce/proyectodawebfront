'use strict';

const f = React.createElement;

class BajaBicicletaButton extends React.Component {
  constructor(props) {
    super(props);
    this.state = { clicked: false };
  }

  render() {
    if (this.state.clicked) {
      window.location.href = 'baja_bicicleta.html'; // Redirigir a la página de reservas
    }

    return f(
      'button',
      { onClick: () => this.setState({ clicked: true }) },
      'Baja bicicleta'
    );
  }
}

class AltaBicicletaButton extends React.Component {
  constructor(props) {
    super(props);
    this.state = { clicked: false };
  }

  render() {
    if (this.state.clicked) {
      window.location.href = 'alta_bicicleta.html'; // Redirigir a la página de reservas
    }

    return f(
      'button',
      { onClick: () => this.setState({ clicked: true }) },
      'Alta bicicleta'
    );
  }
}

class ModificarEspacioButton extends React.Component {
  constructor(props) {
    super(props);
    this.state = { clicked: false };
  }

  render() {
    if (this.state.clicked) {
      window.location.href = 'modificar_espacio.html'; // Redirigir a la página de reservas
    }

    return f(
      'button',
      { onClick: () => this.setState({ clicked: true }) },
      'Modificar espacio'
    );
  }
}

class BorrarEspacioButton extends React.Component {
  constructor(props) {
    super(props);
    this.state = { clicked: false };
  }

  render() {
    if (this.state.clicked) {
      window.location.href = 'baja_espacio.html'; // Redirigir a la página de alquiler
    }

    return f(
      'button',
      { onClick: () => this.setState({ clicked: true }) },
      'Baja espacio'
    );
  }
}

class AltaEspacioButton extends React.Component {
  constructor(props) {
    super(props);
    this.state = { clicked: false };
  }

  render() {
    if (this.state.clicked) {
      window.location.href = 'alta_espacio.html'; // Redirigir a la página de alquiler
    }

    return f(
      'button',
      { onClick: () => this.setState({ clicked: true }) },
      'Alta espacio'
    );
  }
}

//botones para usuario
class ConsultarEstacionesButton extends React.Component {
  constructor(props) {
    super(props);
    this.state = { clicked: false };
  }

  render() {
    if (this.state.clicked) {
      window.location.href = 'consultar_estaciones.html'; // Redirigir a la página de alquiler
    }

    return f(
      'button',
      { onClick: () => this.setState({ clicked: true }) },
      'Consultar estaciones'
    );
  }
}  class ConfirmarReservaButton extends React.Component {
    constructor(props) {
      super(props);
      this.state = { clicked: false };
    }

    render() {
      if (this.state.clicked) {
        window.location.href = 'confirmar_reserva.html'; // Redirigir a la página de alquiler
      }

      return f(
        'button',
        { onClick: () => this.setState({ clicked: true }) },
        'Confirmar reserva'
      );
    }
  }	class VerAlquileresButton extends React.Component {
	  constructor(props) {
	    super(props);
	    this.state = { clicked: false };
	  }

	  render() {
	    if (this.state.clicked) {
	      window.location.href = 'ver_alquileres.html'; // Redirigir a la página de alquiler
	    }

	    return f(
	      'button',
	      { onClick: () => this.setState({ clicked: true }) },
	      'Ver alquileres'
	    );
	  }
	}  class DevolverBicicletaButton extends React.Component {
    constructor(props) {
      super(props);
      this.state = { clicked: false };
    }

    render() {
      if (this.state.clicked) {
        window.location.href = 'devolver_bicicleta.html'; // Redirigir a la página de alquiler
      }

      return f(
        'button',
        { onClick: () => this.setState({ clicked: true }) },
        'Devolver bicicleta'
      );
    }
  }

// Renderizar los botones en sus contenedores correspondientes

//gestor
document.querySelectorAll('.alta_espacio_button_container').forEach(domContainer => {
  const commentID = parseInt(domContainer.dataset.commentid, 10);
  const root = ReactDOM.createRoot(domContainer);
  root.render(f(AltaEspacioButton, { commentID: commentID }));
});

document.querySelectorAll('.modificar_espacio_button_container').forEach(domContainer => {
  const commentID = parseInt(domContainer.dataset.commentid, 10);
  const root = ReactDOM.createRoot(domContainer);
  root.render(f(ModificarEspacioButton, { commentID: commentID }));
});

document.querySelectorAll('.borrar_espacio_button_container').forEach(domContainer => {
  const commentID = parseInt(domContainer.dataset.commentid, 10);
  const root = ReactDOM.createRoot(domContainer);
  root.render(f(BorrarEspacioButton, { commentID: commentID }));
});
document.querySelectorAll('.alta_bicicleta_button_container').forEach(domContainer => {
  const commentID = parseInt(domContainer.dataset.commentid, 10);
  const root = ReactDOM.createRoot(domContainer);
  root.render(f(AltaBicicletaButton, { commentID: commentID }));
});
document.querySelectorAll('.baja_bicicleta_button_container').forEach(domContainer => {
  const commentID = parseInt(domContainer.dataset.commentid, 10);
  const root = ReactDOM.createRoot(domContainer);
  root.render(f(BajaBicicletaButton, { commentID: commentID }));
});

//usuario

document.querySelectorAll('.consultar_estaciones_button_container').forEach(domContainer => {
  const commentID = parseInt(domContainer.dataset.commentid, 10);
  const root = ReactDOM.createRoot(domContainer);
  root.render(f(ConsultarEstacionesButton, { commentID: commentID }));
});

document.querySelectorAll('.confirmar_reserva_button_container').forEach(domContainer => {
  const commentID = parseInt(domContainer.dataset.commentid, 10);
  const root = ReactDOM.createRoot(domContainer);
  root.render(f(ConfirmarReservaButton, { commentID: commentID }));
});
document.querySelectorAll('.ver_alquileres_button_container').forEach(domContainer => {
  const commentID = parseInt(domContainer.dataset.commentid, 10);
  const root = ReactDOM.createRoot(domContainer);
  root.render(f(VerAlquileresButton, { commentID: commentID }));
});
document.querySelectorAll('.devolver_bicicleta_button_container').forEach(domContainer => {
  const commentID = parseInt(domContainer.dataset.commentid, 10);
  const root = ReactDOM.createRoot(domContainer);
  root.render(f(DevolverBicicletaButton, { commentID: commentID }));
});