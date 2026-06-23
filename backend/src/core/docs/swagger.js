import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const appName = process.env.APP_NAME || 'API Template';
const appVersion = process.env.APP_VERSION || '1.0.0';
const appDescription = process.env.APP_DESCRIPTION || 'Documentação da API';
const swaggerServerUrl = process.env.SERVER_SWAGGER || 'http://localhost:3000';
const customSiteTitle = `${appName} | API Docs`;

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: appName,
      version: appVersion,
      description: `
          Bem-vindo à documentação oficial da API do **${appName}**.
          
          ${appDescription}

          ### 🔒 Como usar:
          1. Faça login na rota de \`Auth\` para obter o seu Token.
          2. Clique no botão **Authorize** e cole o Token.
          3. Use o filtro no topo para encontrar rapidamente o endpoint desejado.
      `,
    },
    servers: [
      {
        url: swaggerServerUrl,
        description: 'Servidor Local/Desenvolvimento',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/modules/**/*.swagger.yaml'],
};

const swaggerSpec = swaggerJsdoc(options);

export default function setupSwagger(app) {
  app.use(
    '/docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
     customSiteTitle: customSiteTitle,
      customCss: `
        .swagger-ui .topbar { display: none; }
        .swagger-ui .info { margin-top: 20px; }
      `,
      // 4. Custom Favicon: Se tiver o ícone do projeto, pode apontar a URL aqui.
      // customfavIcon: '/assets/favicon.ico', 
      swaggerOptions: {
        docExpansion: 'none',
        filter: true,
        tagsSorter: 'alpha',
        operationsSorter: 'method',
        persistAuthorization: true,
        displayRequestDuration: true,  // Mostra os milissegundos que a API demorou a responder
        syntaxHighlight: {
          theme: 'monokai'
        }
      },
    })
  );
}