FROM node:18-alpine

WORKDIR /usr/src/app

# Copia dependências primeiro para otimizar o cache
COPY package*.json ./

# Instala as dependências (incluindo devDependencies como nodemon)
RUN npm install

# Copia o restante do código
COPY . .

ENV NODE_ENV=development

EXPOSE ${PORT:-3001}

CMD ["npm", "run", "dev"]