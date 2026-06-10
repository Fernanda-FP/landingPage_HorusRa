# Hórus-Rá

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-2CA5E0?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

Landing Page B2B desenvolvida para o ecossistema **Hórus-Rá**, focada em Inteligência Preditiva, People Analytics e adequação à NR-1 para saúde corporativa.

O design foi estruturado com foco em conversão e credibilidade institucional, utilizando a paleta oficial da marca (Dark Plum e Golden) e arquitetura de componentes moderna.

## Tecnologias Utilizadas
- **Frontend:** React.js com Vite
- **Estilização:** Tailwind CSS (v4)
- **Design System:** Arquitetura Bento Box, Animações CSS Nativas, Tipografia Marcellus/Inter
- **Infraestrutura:** Docker (Multi-stage build) + Nginx

---

## Como executar o projeto

Você pode rodar este projeto de duas formas: no ambiente local de desenvolvimento (Node) ou isolado em um contêiner (Docker).

### Opção 1: Ambiente de Desenvolvimento Local

1. Certifique-se de ter o Node.js instalado.
2. Clone o repositório e acesse a pasta:
   ```bash
   git clone [https://github.com/Fernanda-FP/landingPage_HorusRa.git](https://github.com/Fernanda-FP/landingPage_HorusRa.git)
   cd landingPage_HorusRa
    ```
3. Instale as dependências:
    ```bash
    npm install
    ```
4. Inicie o servidor de desenvolvimento:
     ```bash
    npm run dev
    ```
5. Acesse http://localhost:5173 no navegador.

### Opção 2: Ambiente de Produção

1. Certifique-se de ter o Docker e o Docker Compose instalados.
2. Na raiz do projeto, execute:
     ```bash
    docker compose up -d --build
    ```
3. Acesse http://localhost:8080 no navegador.

Para parar o contêiner, execute:
 ```bash
    docker compose down
    ```