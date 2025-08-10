# TIC TAC TOE - BMP

Este projeto foi construído baseado no defafio técnico proposto pela BMP para o cargo de Desenvolvedor Front-end Sênior.

## Funcionalidades

- Onboarding para coletar nomes e quem iniciará o jogo;
- Jogo Tic Tac Toe com:
  - Botões para iniciar jogo, reiniciar jogada e zerar placar;
  - Placar com vitórias de cada jogador e empates;
  - Timer configurável;
  - Modais para vitórias, empates e fim de jogo.
- Configuração permitindo alterar:
  - Nomes;
  - Cor da peça;
  - Cor da seleção;
  - Cor do tabuleiro;
  - Cor de fundo;
  - Timer.

## Demonstração

https://bmp.sasolutions.com.br

## Stack utilizada

**Front-end:** React, React Router, TailwindCSS, Vite, Eslint

## Rodando localmente

Clone o projeto

```bash
  git clone https://github.com/sasolutions-oficial/bmp-test-senior
```

Entre no diretório do projeto

```bash
  cd bmp-test-senior
```

Instale as dependências

```bash
  yarn
```

Inicie o servidor

```bash
  yarn dev
```

## Deploy

Para fazer o deploy desse projeto rode

```bash
  yarn build
```

## Apêndice

### Estrutura de pastas

```markdown
.
├── public/
├── src/
│ ├── components/
│ ├── constants/
│ ├── helpers/
│ ├── hooks/
│ ├── layouts/
│ ├── pages/
│ ├── routes/
│ ├── store/
│ ├── App.jsx
│ └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README
└── vite.config.js
```

### Decisões Técnicas

#### Nomenclaturas

- images: snake_case;
- pastas de componentes e pages: PascalCase;
- demais pastas: camelCase;
- const e functions: camelCase;
- components: PascalCase.

#### Padrão de componentização: Composition pattern

Escolhido pelo fato de permitir que cada parte do componente seja responsável por si mesma, controlando seus estados e propriedades.

É um padrão mais verboso, o que reduz a velocidade de criação de componentes, no entanto, permite que ele seja flexivel e passível de alterações consideráveis sem grandes esforços. Possui menor acoplamento.

#### Padrão de estilo

Para compor os estilos dos componentes foi escolhido TailwindCSS por ser flexivel e fácil de implementar, além de ser usado em grande escala no mercado.

Para permitir maior facilidade na leitura dos componentes optou-se por separar os estilos em um arquivo chamado styles.js onde optou-se pelo seguinte padrão:

```js
// Exemplo de styles.js
export const styles = {
    container: "flex flex-col"
    inputText: {
        label: "text-black",
        input: "block",
        errorMessage: "text-red-500",
        helperText: "text-white"
    }
}

```

#### Separação das partes por contexto

Com objetivo de facilitar a criação e manutenção dos componentes optou-se por agrupar o código por contexto, isto é, cada tipo de arquivo fica dentro de um contexto (pasta) no qual pode ser usado com facilidade. Exemplo:

- Hooks: agrupa todos os hooks reutilizáveis na plataforma;
- constants: agrupa constantes reutilizáveis na plataforma;
- Pages: agrupa todas as páginas disponíveis para uso na plataforma.

#### Estado global

Com o objetivo de agrupar globalmente os dados que são utilizados de forma continua pela plataforma, optou-se pela criação de uma store baseada no estilo de uso do Zustand.

O arquivo "store" possui a função createStore, responsável pela lógica de criação de uma store e um provider para disponibilidade global. Também foi disponibilizado um hook chamado useStore, onde é possível criar uma store global com acesso aos dados do contexto.

```js
// Exemplo de store criada
import { createStore } from "path/to/store/store";

export const { StoreProvider, useStore } = createStore(
  {
    count: 0,
    isVisible: false,
    history: [],
    name: "",
    people: {},
  },
  {
    storageKey: "storage_key",
  }
);
```

#### Pages

As pages são organizadas da seguinte forma:

- components: componentes reutilizáveis ou não no contexto de cada page;
- index: arquivo que pode ter duas atribuições:
  - exportador de componentes da pasta filha components;
  - arquivo onde a page é montada, exibindo o layout.
- useController: arquivo responsável por armazenar toda a lógica de negócios. Todas as validações são centralizadas nele para que seja o único ponto de entrada de dados no layout.
  - podem haver raras exceções, onde alguma validação não passa por ele.
- states: arquivo responsável por expor os estados locais da page, isto é, aqueles que são resetados após fim do ciclo de vida. São exportados getters e setters.

#### App e main

Os arquivos App e Main são especiais em qualquer projeto construído com React.js. Neste projeto suas funções são:

- App: retornar AppRoutes
- Main: conter o StoreProvider

#### Considerações finais

Por ser um projeto de curtíssima prazo não foi possível contemplar tudo que pode ser considerado como adequado para ter em um projeto, portanto, para desenvolvimentos futuros pretende-se:

- incluir testes unitários
- realizar teste end-to-end
- incluir Storybook para componentes
- incluir TypeScript

## Autores

- [Josue S Costa](https://www.github.com/sasolutions-oficial)
