/**
 * ### **9️⃣ Conversão Implícita em Operadores Lógicos**

Explique o resultado das expressões:

```jsx
console.log("5" - 2);
console.log("5" + 2);
console.log(true + 1);
console.log(false + 10);
```
 */

console.log("5" - 2); // 3
// Justificativa: O operador de subtração (-) força a conversão implícita da string "5" para o número 5, resultando em 5 - 2 = 3.
console.log("5" + 2); // "52"
// Justificativa: O operador de adição (+) com uma string realiza a concatenação, então "5" + 2 resulta na string "52".
console.log(true + 1); // 2
// Justificativa: O valor booleano true é convertido para o número 1, então 1 + 1 = 2.
console.log(false + 10); // 10
// Justificativa: O valor booleano false é convertido para o número 0, então 0 + 10 = 10.
