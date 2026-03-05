
---

### **README.md da RI6**

```markdown
# RI6 - Calculadora Especial com TypeScript

Calculadora CLI em TypeScript utilizando herança, polimorfismo e classe abstrata.  
Inclui operações básicas + fórmula de Bhaskara.

## Arquivos do projeto
- `calculo.ts`
- `soma.ts`, `subtracao.ts`, `multiplicacao.ts`, `divisao.ts`, `potencia.ts`, `radiciacao.ts`
- `bhaskara.ts`
- `mensagens.ts`
- `index.ts`
- `tsconfig.json`

## Como rodar

1. Coloque todos os arquivos na mesma pasta.
2. Abra o terminal **dentro dessa pasta**.
3. Execute os comandos abaixo (faça apenas uma vez):

```bash
npm init -y
npm install typescript @types/node ts-node --save-dev

excute a calculadora com o comando: npx ts-node index.ts

## Como usar (Exemplos)
10 5 Somar
20 4 Dividir
2 3 Potenciar
16 4 Radiciar
2 3 4 Bhaskara
Digite: "sair", para sair do programa.
