import * as readline from 'readline';
import Mensagens from './mensagens';
import Soma from './soma';
import Subtracao from './subtracao';
import Multiplicacao from './multiplicacao';
import Divisao from './divisao';
import Potencia from './potencia';
import Radiciacao from './radiciacao';
import Bhaskara from './bhaskara';

const mensagens = new Mensagens();
mensagens.mostrarIntroducao();

const leitor = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const perguntar = () => {
  leitor.question('Quais são seus números e a operação desejada?\n', (valor) => {
    const instrucoes = valor.trim().split(/\s+/);

    if (instrucoes.length === 1 && instrucoes[0].toUpperCase() === 'SAIR') {
      console.log('Até logo!');
      leitor.close();
      return;
    }

    const operacao = instrucoes[instrucoes.length - 1];

    if (operacao.toUpperCase() === 'BHASKARA' && instrucoes.length === 4) {
      const a = Number(instrucoes[0]);
      const b = Number(instrucoes[1]);
      const c = Number(instrucoes[2]);
      const bhaskara = new Bhaskara();
      console.log(`O resultado da operação é:\n${bhaskara.calcular(a, b, c)}\n`);
    } else if (instrucoes.length === 3) {
      const numero1 = Number(instrucoes[0]);
      const numero2 = Number(instrucoes[1]);
      let resultado: number | string;

      switch (operacao) {
        case 'Somar':
          resultado = new Soma().calcular(numero1, numero2);
          break;
        case 'Subtrair':
          resultado = new Subtracao().calcular(numero1, numero2);
          break;
        case 'Multiplicar':
          resultado = new Multiplicacao().calcular(numero1, numero2);
          break;
        case 'Dividir':
          resultado = new Divisao().calcular(numero1, numero2);
          break;
        case 'Potenciar':
          resultado = new Potencia().calcular(numero1, numero2);
          break;
        case 'Radiciar':
          resultado = new Radiciacao().calcular(numero1, numero2);
          break;
        default:
          console.log('Operação inválida!\n');
          perguntar();
          return;
      }
      console.log(`O resultado da operação é: ${resultado}\n`);
    } else {
      console.log('Formato inválido! Use: num1 num2 operacao\n');
    }

    perguntar();
  });
};

perguntar();