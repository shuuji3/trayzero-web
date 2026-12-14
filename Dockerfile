FROM node:26-alpine
WORKDIR /app
RUN npm i -g pnpm@12.29.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
CMD ["pnpm", "dev", "--host", "0.0.0.0"]
