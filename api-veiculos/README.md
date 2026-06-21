    # API de Veículos e Controle de Usuários - Lartop

Esta API foi desenvolvida como projeto prático para a entrega final do módulo, utilizando o ecossistema **Node.js** com o framework **Express**. A principal proposta do projeto é trabalhar com persistência de dados híbrida no mesmo ambiente, dividindo as responsabilidades em dois bancos distintos: o **MySQL** (gerenciado via Sequelize) cuida de toda a parte relacional de cadastro, gerenciamento e autenticação de usuários, enquanto o **MongoDB** (gerenciado via Mongoose) armazena de forma não-relacional os dados de carros, motos e marcas de roupas.

O código foi estruturado seguindo o padrão MVC para garantir uma separação limpa de responsabilidades e facilitar futuras manutenções. Alinhado com as diretrizes de segurança da **OWASP Top 10**, o projeto implementa criptografia de senhas com o algoritmo `bcrypt` antes de salvar no banco e protege os endpoints sensíveis através de um middleware que valida a assinatura de tokens **JWT (JSON Web Tokens)** gerados no login. Para blindar a aplicação contra ataques comuns de força bruta e negação de serviço (DoS), integramos o `helmet` para configurar os cabeçalhos HTTP e o `express-rate-limit` para limitar a taxa de requisições por IP.

Visando a portabilidade do ambiente e eliminando a necessidade de configurações locais complexas, toda a infraestrutura foi conteinerizada utilizando **Docker** e **Docker Compose**, permitindo subir a API e os serviços de banco de dados integrados de forma totalmente isolada. Por fim, a documentação dos endpoints foi gerada automaticamente através do **Swagger**, disponibilizando uma interface interativa completa para testes das rotas direto pelo navegador no caminho `/api-docs`.

## 🚀 Como Rodar o Projeto

1. Certifique-se de ter o Docker e o Docker Compose instalados na sua máquina.
2. Clone este repositório para o seu ambiente local.
3. Duplique o arquivo `.env.example`, renomeie a cópia para `.env` e ajuste as credenciais caso necessário.
4. No terminal da raiz do projeto, execute o comando para buildar e rodar as imagens e containers em segundo plano:
   ```bash
   docker-compose up -d --build