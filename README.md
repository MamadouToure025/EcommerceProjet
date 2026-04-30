# 🛍️ Projet E-Commerce "Miino"

Ce projet est une application web e-commerce complète (Full-Stack) développée dans le cadre d'un projet personnel. Il simule une boutique en ligne proposant un catalogue de vêtements et d'accessoires.

## 🛠️ Technologies Utilisées

### Back-end
* **Java 17**
* **Spring Boot 3** (Spring Web, Spring Data JPA)
* **Spring Security** (pour l'authentification et l'autorisation)
* **Maven** (Gestionnaire de dépendances et de build)

### Front-end
* **Angular** (Interface utilisateur réactive)
* **HTML5 / CSS3**

### Base de données & Infrastructure
* **PostgreSQL** (Base de données relationnelle)
* **Docker & Docker Compose** (Conteneurisation des environnements)

## 🏗️ Architecture du Projet

Le projet back-end suit une architecture en 3 couches (N-Tiers) standard, séparant clairement les responsabilités :
* `Controllers` : Expose l'API REST pour la communication avec le client Angular.
* `Services` : Contient toute la logique métier de l'application.
* `Repositories` : Gère l'accès et la persistance des données via Hibernate/JPA.

## 🚀 Comment lancer le projet localement ?

### 1. Prérequis
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé et en cours d'exécution.
* [Java 17](https://adoptium.net/) installé.
* [Node.js](https://nodejs.org/) installé (pour la partie Angular).

### 2. Démarrer la Base de Données
Placez-vous à la racine du projet et lancez le conteneur Docker pour PostgreSQL :
```bash
docker-compose up -d db