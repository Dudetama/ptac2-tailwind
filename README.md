# Biblioteca Aurora

Catálogo de uma biblioteca digital feito com React, Vite, Tailwind CSS v4 e shadcn/ui.
Dá para filtrar livros por gênero, emprestar e devolver, reservar por e-mail,
consultar a disponibilidade e acompanhar as ações no painel de atividade.
Tem tema claro e escuro.

## Como rodar

O projeto está dentro da pasta `biblioteca`:

```bash
cd biblioteca
npm install
npm run dev
```

Para gerar o build de produção: `npm run build`.

## Decisões técnicas

- **Dados separados:** o catálogo fica em `src/data/books.js`, fora do JSX.
- **Lifting state up:** o gênero ativo e os empréstimos ficam no `App` e descem por props.
- **Estado mínimo:** o contador `Empréstimos (n)` vem de `loans.length`, sem segundo estado.
- **Imutabilidade:** os empréstimos usam spread e `filter`, nunca `push`.
- **Observer:** o painel de atividade recebe os avisos pelo `eventBus`, sem props.
- **Dark mode:** a classe `dark` fica no elemento raiz do `App`.
- **shadcn/ui:** `Button`, `Input` e `Card` são usados na interface.

## RF7: ordem no console

A ordem é: `sincrono`, depois `microtask`, depois `macrotask`.

O `console.log('sincrono')` roda direto na **call stack**. O `.then` da Promise vai para a fila de **microtasks**, que o event loop esvazia assim que a call stack fica livre. O `setTimeout` vai para a fila de **macrotasks**, que só é processada depois das microtasks, mesmo com tempo 0.

## Observer (painel de atividade)

```mermaid
flowchart LR
  A[Ação: emprestar, filtrar, reservar...] -->|emit| B[eventBus]
  B -->|avisa os inscritos| C[ActivityPanel]
  C -->|useEffect: subscribe| B
  C -->|cleanup: unsubscribe| B
```

O `ActivityPanel` se inscreve com `subscribe` dentro de um `useEffect`. O `subscribe` devolve uma função de cancelamento, que o cleanup chama quando o painel desmonta. Assim os eventos não duplicam ao ocultar e mostrar o painel.

## Capturas de tela

Desktop:![alt text](image.png)
Tema escuro:![alt text](image-1.png)

## Commits

Initial commit
vite e tailwind instalados
esqueleto
feat: event bus
commit 5
commit final
