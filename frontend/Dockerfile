# Étape 1 : Construction (Build)
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --configuration=production

# Étape 2 : Serveur web (Nginx)
FROM nginx:alpine
# Copie des fichiers compilés vers le dossier par défaut de Nginx
COPY --from=build /app/dist/*/browser /usr/share/nginx/html
# Exposition du port 80
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]