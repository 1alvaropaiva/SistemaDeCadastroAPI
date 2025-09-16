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
        summary: "Rota inicial",
        responses: {
          "200": {
            description: "Retorna 'server online'"
          }
        }
      }
    }
  }
};

export function setupSwagger(app: Express) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDoc));
}
