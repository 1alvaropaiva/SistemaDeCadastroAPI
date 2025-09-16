import swaggerUi from "swagger-ui-express";
import { Express } from "express";

const swaggerDoc = {
  openapi: "3.0.0",
  info: {
    title: "Sistema de Cadastro API",
    version: "1.0.0",
    description: "Documentação da API do Sistema de Cadastro"
  },
  servers: [
    {
      url: "http://localhost:7777",
      description: "Servidor local"
    }
  ],
  paths: {
    "/": {
      get: {
        summary: "Rota padrão",
        responses: {
          "200": {
            description: "Retorna 'server online'"
          }
        }
      }
    },
    "/user": {
      get: {
        summary: "Lista os usuários",
        tags: ["Users"],
        parameters: [
          {
            in: "query",
            name: "nome",
            schema: { type: "string" },
            description: "Filtra usuários pelo nome (like)"
          },
          {
            in: "query",
            name: "cpf",
            schema: { type: "string" },
            description: "Filtra usuários pelo CPF exato (=)"
          }
        ],
        responses: {
          "200": {
            description: "Lista de usuários"
          }
        }
      },
      post: {
        summary: "Cria um novo usuário",
        tags: ["Users"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UserInput" }
            }
          }
        },
        responses: {
          "201": { description: "Usuário criado com sucesso" },
          "400": { description: "Erro de validação (ex: CPF inválido ou duplicado)" }
        }
      }
    },
    "/user/{id}": {
      get: {
        summary: "Busca usuário pelo ID",
        tags: ["Users"],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" }
          }
        ],
        responses: {
          "200": { description: "Usuário encontrado" },
          "404": { description: "Usuário não encontrado" }
        }
      },
      put: {
        summary: "Atualiza usuário existente",
        tags: ["Users"],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" }
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UserInput" }
            }
          }
        },
        responses: {
          "200": { description: "Usuário atualizado com sucesso" },
          "400": { description: "Erro de validação" },
          "404": { description: "Usuário não encontrado" }
        }
      },
      delete: {
        summary: "Remove um usuário",
        tags: ["Users"],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" }
          }
        ],
        responses: {
          "204": { description: "Usuário removido com sucesso" },
          "404": { description: "Usuário não encontrado" }
        }
      }
    }
  }
};

export function setupSwagger(app: Express) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDoc));
}
