/**
 * ### **🔟 Desafio Final: Expressão**

Dada a seguinte expressão:

```jsx
let x = 5;
let y = 10;
let z = (x++ * --y) / 2 + (y % 3);
```

Qual será o valor final de `z`? Justifique seu raciocínio.
 */

let x = 5;
let y = 10;
let z = (x++ * --y) / 2 + (y % 3);
console.log("Valor final de z:", z); // 26
// Justificativa:
// 1. O operador de pré-decremento (--y) reduz o valor de y em 1 antes da operação, então y se torna 9.
// 2. O operador de pós-incremento (x++) usa o valor atual de x (5) na operação e depois incrementa x para 6.
// 3. A expressão dentro dos parênteses é avaliada primeiro: (5 * 9) = 45.
// 4. Em seguida, dividimos por 2: 45 / 2 = 22.5.
// 5. O operador de módulo (y % 3) calcula o resto da divisão de y (9) por 3, que é 0.
// 6. Finalmente, somamos os dois resultados: 22.5 + 0 = 22.5.
// Portanto, o valor final de z é 22.5.