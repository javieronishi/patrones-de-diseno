export { }

// Patron Builder

class Usuario{
  public nombre: string = "";
  public apellido: string = "";
  public email: string = "";
  public telefono: string = "";
  public direccion: string = "";

  mostrarInformacion() {
    console.log(`
      Usuario: ${this.nombre} ${this.apellido},
      Email: ${this.email},
      Telefono: ${this.telefono},
      Dirección: ${this.direccion}
      `);
  }
}

class UsuarioBuilder {
  private usuario: Usuario;

  constructor() {
    this.usuario = new Usuario();
  }

  setNombre(nombre: string): UsuarioBuilder {
    this.usuario.nombre = nombre
    return this; // para poder encadenar métodos
  }

  setApellido(apellido: string): UsuarioBuilder {
    this.usuario.apellido = apellido
    return this
  }

  setEmail(email: string): UsuarioBuilder {
    this.usuario.email = email
    return this
  }

  setTelefono(telefono: string): UsuarioBuilder {
    this.usuario.telefono = telefono
    return this
  }

  setDireccion(direccion: string): UsuarioBuilder {
    this.usuario.direccion = direccion
    return this
  }

  build(): Usuario {
    return this.usuario
  }
}

const miUsuario = new UsuarioBuilder()
  .setNombre("Javier")
  .setApellido("Onishi")
  .setEmail("javier@correo.com")
  .build();

miUsuario.mostrarInformacion();
