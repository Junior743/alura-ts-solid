import Cliente from "../entities/Cliente";
import IClientRepository from "./interfaces/IClientRepository";

export default class PostgresRepository implements IClientRepository {
  private db: Record<number, Cliente>;

  constructor() {
    this.db = {};
  }

  adicionaCliente(cliente: Cliente): void {
    this.db[cliente.id] = cliente;
  }

  listaClientes(): Cliente[] {
    return Object.keys(this.db).map((k) => this.db[parseInt(k)]);
  }
}
