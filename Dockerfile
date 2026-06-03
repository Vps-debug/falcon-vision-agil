# ── Imagem base ──
FROM node:20

# ── Diretório de trabalho dentro do container ──
WORKDIR /app

# ── Copia os arquivos de dependência primeiro (otimiza o cache do Docker) ──
COPY package*.json ./

# ── Instala as dependências ──
RUN npm install

# ── Copia o restante do projeto ──
COPY . .

# ── Expõe a porta usada pela API ──
EXPOSE 3000

# ── Comando para iniciar o servidor ──
CMD ["node", "server.js"]
