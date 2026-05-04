export class Sucursal {
  constructor(
    public readonly id: string,
    public readonly tenantId: string,
    public nombre: string,
    public direccion: string,
    public telefono: string,
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date(),
  ) {}
}
