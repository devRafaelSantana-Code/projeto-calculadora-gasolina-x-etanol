# ⛽ Calculadora de Combustível — Gasolina vs Etanol

<p align="center">
&#x20; <img src="[https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)" alt="React 19">
&#x20; <img src="[https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)" alt="TypeScript">
&#x20; <img src="[https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)" alt="Vite">
</p>

<p align="center">
&#x20; <a href="#-sobre-o-projeto"><img src="[https://img.shields.io/badge/Sobre-263238?style=for-the-badge](https://img.shields.io/badge/Sobre-263238?style=for-the-badge)" alt="Sobre o projeto"></a>
&#x20; <a href="#-funcionalidades"><img src="[https://img.shields.io/badge/Funcionalidades-37474F?style=for-the-badge](https://img.shields.io/badge/Funcionalidades-37474F?style=for-the-badge)" alt="Funcionalidades"></a>
&#x20; <a href="#-tecnologias"><img src="[https://img.shields.io/badge/Tecnologias-263238?style=for-the-badge](https://img.shields.io/badge/Tecnologias-263238?style=for-the-badge)" alt="Tecnologias"></a>
&#x20; <a href="#-regra-de-negócio"><img src="[https://img.shields.io/badge/Regra_de_Neg%C3%B3cio-37474F?style=for-the-badge](https://img.shields.io/badge/Regra_de_Neg%C3%B3cio-37474F?style=for-the-badge)" alt="Regra de negócio"></a>
&#x20; <a href="#-como-executar"><img src="[https://img.shields.io/badge/Execu%C3%A7%C3%A3o-263238?style=for-the-badge](https://img.shields.io/badge/Execu%C3%A7%C3%A3o-263238?style=for-the-badge)" alt="Execução"></a>
</p>

---

## 📌 Sobre o Projeto

A **Calculadora de Combustível — Gasolina vs Etanol** é uma aplicação desenvolvida em React 19 e TypeScript que compara os preços dos combustíveis para identificar qual opção apresenta o melhor custo-benefício.

A aplicação utiliza a relação matemática entre os preços do etanol e da gasolina, considerando a diferença de rendimento energético entre os combustíveis.

O projeto foi desenvolvido com foco na construção de interfaces reativas, tipagem estática e boas práticas de organização de componentes, aplicando conceitos fundamentais do ecossistema React e TypeScript.

---

## 🎯 Funcionalidades

- **Comparação de Combustíveis:** identificação da opção mais vantajosa entre gasolina e etanol.
- **Entrada de Preços:** formulário para informar os valores dos combustíveis.
- **Cálculo Automático:** aplicação da regra de negócio para comparar os preços informados.
- **Resultado Dinâmico:** apresentação do combustível mais econômico conforme os valores inseridos.
- **Formatação Monetária:** exibição dos valores no padrão brasileiro de moeda (BRL).
- **Validação de Dados:** utilização de recursos do formulário para controlar a entrada de valores numéricos.
- **Interface Reativa:** atualização dos resultados conforme o estado da aplicação.

---

## 🏗️ Tecnologias

<p align="center"> <img src="[https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)" alt="HTML5"> <img src="[https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)" alt="CSS3"> <img src="[https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)" alt="JavaScript"> <img src="[https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)" alt="React"> <img src="[https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)" alt="TypeScript"> <img src="[https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)" alt="Vite"> </p>

| Tecnologia          | Aplicação no Projeto                                                              |
| :------------------ | :-------------------------------------------------------------------------------- |
| **React 19**        | Construção da interface por componentes e gerenciamento de estado.                |
| **TypeScript**      | Tipagem estática, definição de tipos e maior segurança durante o desenvolvimento. |
| **Vite**            | Ambiente de desenvolvimento e ferramenta de build.                                |
| **JavaScript ES6+** | Implementação da lógica de comparação e manipulação de dados.                     |
| **HTML5**           | Estrutura semântica da aplicação.                                                 |
| **CSS3**            | Estilização e apresentação visual da interface.                                   |

### Conceitos Técnicos Aplicados

- Componentização e organização de interfaces.
- Tipagem estática com TypeScript.
- Definição de interfaces para estruturas de dados.
- Manipulação de eventos de formulário.
- Controle de estado em componentes React.
- Renderização condicional de resultados.
- Utilização de propriedades nativas de elementos HTML.
- Extração de valores numéricos com `valueAsNumber`.
- Formatação monetária com `Intl.NumberFormat`.
- Desenvolvimento de interfaces reativas.

---

## 📐 Regra de Negócio

A aplicação utiliza como referência a relação de rendimento energético entre os combustíveis.

O etanol é considerado vantajoso quando seu preço representa menos de 70% do preço da gasolina.

### Fórmula de Comparação

[
text{Relação} = frac{text{Preço do Etanol}}{text{Preço da Gasolina}}
]

A partir do resultado, a aplicação determina qual combustível apresenta o melhor custo-benefício.

| Condição                     | Resultado               |
| :--------------------------- | :---------------------- |
| Relação menor que 0,7        | Etanol mais vantajoso   |
| Relação maior ou igual a 0,7 | Gasolina mais vantajosa |

O cálculo é realizado com base nos preços informados pelo usuário, utilizando o percentual de referência de 70%.

---

## 💻 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.
- npm instalado.
- [Git](https://git-scm.com/) instalado.

### 1. Clonar o Repositório

```bash
git clone URL-DO-REPOSITORIO.git
```

### 2. Acessar a Pasta do Projeto

```bash
cd calculadora-gasolina-etanol
```

### 3. Instalar as Dependências

```bash
npm install
```

### 4. Executar a Aplicação

```bash
npm run dev
```

Após iniciar o servidor, acesse o endereço local disponibilizado pelo Vite no terminal.

### 5. Gerar a Build de Produção

```bash
npm run build
```

O processo gera os arquivos otimizados da aplicação para publicação.

---

## 🧠 Aprendizados e Evolução Técnica

O desenvolvimento da calculadora permitiu consolidar conhecimentos fundamentais para a construção de aplicações modernas com React e TypeScript.

- **React:** gerenciamento de estado, renderização condicional e organização de interfaces por componentes.
- **TypeScript:** definição de interfaces, tipagem de eventos e segurança na manipulação de dados.
- **Formulários:** captura de valores numéricos, tratamento de eventos e controle de entradas.
- **Internacionalização:** utilização da Web API `Intl.NumberFormat` para formatação monetária no padrão brasileiro.
- **Lógica de Programação:** aplicação de operações matemáticas e condições para determinar o resultado da comparação.

O projeto demonstra a aplicação prática de conceitos de desenvolvimento front-end, unindo lógica de programação, tipagem estática e construção de interfaces reativas.

---

## 👨‍💻 Autor

**Rafael Santana**

Estudante de Engenharia da Computação, com foco em desenvolvimento Full-Stack e Engenharia de Software.

<p align="left">
&#x20; <a href="[https://github.com/devRafaelSantana-Code](https://github.com/devRafaelSantana-Code)" target="_blank">
&#x20; <img src="[https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)" alt="GitHub">
&#x20; </a>
</p>

---

<p align="center">
&#x20; Projeto desenvolvido para fins educacionais e para consolidação de conhecimentos em React, TypeScript, gerenciamento de estado, tipagem estática e desenvolvimento de interfaces responsivas.
</p>
