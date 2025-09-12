interface RequestConUsuario extends Request {
  user: {
    sub: number; 
    correo: string;
  };
}
