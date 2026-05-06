import { Funcionario } from "./Funcionario";

export class Empresa {
  private funcionarios: Funcionario[] = [];

  public adicionarFuncionario(funcionario: Funcionario): void {
    const existe = this.funcionarios.find(f => f.matricula === funcionario.matricula);

    if (existe) {
      console.log("Erro: matrícula já cadastrada.");
      return;
    }

    this.funcionarios.push(funcionario);
    console.log(`Funcionário "${funcionario.nome}" adicionado.`);
  }

  public atualizarSalario(matricula: number, salario: number): void {
    const funcionario = this.funcionarios.find(f => f.matricula === matricula);

    if (!funcionario) {
      console.log("Erro: funcionário não encontrado.");
      return;
    }

    if (salario <= 0) {
      console.log("Erro: salário inválido.");
      return;
    }

    funcionario.salario = salario;
    console.log(`Salário atualizado para R$ ${salario}.`);
  }

  public consultarFuncionario(matricula: number): Funcionario | undefined {
    const funcionario = this.funcionarios.find(f => f.matricula === matricula);

    if (!funcionario) {
      console.log("Erro: funcionário não encontrado.");
      return undefined;
    }

    return funcionario;
  }
}