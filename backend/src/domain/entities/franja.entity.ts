export class Franja {
  constructor(
    public readonly id: string,
    public readonly tenantId: string,
    public readonly sucursalId: string,
    public horaInicio: Date,
    public horaFin: Date,
    public capacidadTotal: number,
    public readonly createdAt: Date = new Date(),
  ) {}
}
