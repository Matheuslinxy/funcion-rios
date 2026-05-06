import { Funcionario } from "./Funcionario";
import { Empresa } from "./Empresa";

const empresa = new Empresa();

// Cadastro dos funcionariso 
const f1 = new Funcionario(1, "João", "Dev", 3000);
const f2 = new Funcionario(2, "Maria", "Designer", 3500);
const f3 = new Funcionario(3, "Carlos", "Gerente", 5000);

empresa.adicionarFuncionario(f1);
empresa.adicionarFuncionario(f2);
empresa.adicionarFuncionario(f3);

// Atualizasao 
empresa.atualizarSalario(2, 4000);

// Consulta de funcionarios 
const resultado = empresa.consultarFuncionario(2);

if (resultado) {
  console.log("Funcionário encontrado:");
  console.log(resultado);
}

// Teste de erros
empresa.consultarFuncionario(999);