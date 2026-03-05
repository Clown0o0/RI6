export default class Bhaskara {
  public calcular(a: number, b: number, c: number): string {
    const delta = b * b - 4 * a * c;
    if (delta < 0) return "Não existem raízes reais.";
    const r1 = (-b + Math.sqrt(delta)) / (2 * a);
    const r2 = (-b - Math.sqrt(delta)) / (2 * a);
    return `Raiz 1: ${r1.toFixed(2)}\nRaiz 2: ${r2.toFixed(2)}`;
  }
}