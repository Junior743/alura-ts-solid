import Pagamento from "./Pagamento";
import Colaborador from "./Colaborador";
import { Cargos } from "./enum/cargos";
import CalculaSalario from "./CalculaSalario";
import GerarRelatorio from "./GerarRelatorio";
import QuadroColaboradores from "./QuadroColaboradores";

const colaborador1 = new Colaborador("José", Cargos.Estagiario);
const colaborador2 = new Colaborador("Maria", Cargos.Junior);
const colaborador3 = new Colaborador("João", Cargos.Pleno);

const quadroColaboradores = new QuadroColaboradores();
const calculaSalario = new CalculaSalario();
const pagamento = new Pagamento(calculaSalario);
const gerarRelatorio = new GerarRelatorio(
  quadroColaboradores.colaboradores,
  calculaSalario
);

quadroColaboradores.contratarColaborador(colaborador1);
quadroColaboradores.contratarColaborador(colaborador2);
quadroColaboradores.contratarColaborador(colaborador3);

console.log(gerarRelatorio.gerarJSON());

console.log(colaborador1);

pagamento.pagar(colaborador1);

console.log(colaborador1);
