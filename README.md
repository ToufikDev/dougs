# README – Test Dougs

## 🧩 Description  
Projet de test technique pour **Dougs** : application de gestion de mouvements.  
Ce projet a pour objectif de démontrer les compétences techniques en **NestJS**, **Angular** et **Prisma/PostgreSQL**.  

Il intègre la dernière version de **Prisma**, désormais entièrement écrite en **TypeScript** (abandon du moteur Rust), offrant un **gain de performance significatif**.

## ⚙️ Stack technique  
- **Frontend** : Angular 21.0.1  
- **Backend** : NestJS 11.0.14 + Prisma 7 + GraphQL  
- **Base de données** : PostgreSQL (via Docker)

## 📦 Prérequis  
Avant de démarrer, assurez-vous d’avoir installé :  
- **Node.js** ≥ 20  
- **Docker** (pour la base PostgreSQL)  
- **Angular CLI** et **Nest CLI**

## 🔧 Configuration  
1. Vous trouverez un fichier `.env` à la racine du backend.  
2. Renseignez la variable suivante :  

```
DATABASE_URL=postgresql://user:password@localhost:5432/movement_db?schema=public&connection_limit=5&socket_timeout=3
```

3. Assurez-vous d’avoir créé une base de données PostgreSQL nommée **movement_db**.

## 🚀 Installation et lancement rapide  
1. Installez les dépendances du projet :  
   ```bash
   npm install
   ```
2. Lancez le frontend et le backend :  
   ```bash
   npm start
   ```

## 🔧 GraphQL
1. L'API graphQL est disponible sur l'url   

```
http://localhost:4000/graphql
```
