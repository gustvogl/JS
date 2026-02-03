/**
 * ### **8️⃣ Precedência de Operadores**

Considere a expressão abaixo:

```jsx
let resultado = 10 + 5 * 2 > 20 && !false;
```

Qual será o valor da variável `resultado`? Justifique sua resposta.
 */

let resultado = 10 + 5 * 2 > 20 && !false;
console.log("Resultado:", resultado); // false
// Justificativa:
// A expressão é avaliada seguindo a precedência dos operadores:
// 1. Multiplicação: 5 * 2 = 10
// 2. Adição: 10 + 10 = 20
// 3. Comparação: 20 > 20 = false
// 4. Negação: !false = true
// 5. Operador lógico AND: false && true = false
// Portanto, o valor final de `resultado` é false.