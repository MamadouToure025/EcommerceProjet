# Dashboard Dynamique - Documentation

## Vue d'ensemble

Le tableau de bord a été refactorisé pour afficher les données dynamiquement à partir d'une API. Les données codées en dur ont été remplacées par des appels de service.

## Architecture

### Services Créés

#### 1. **DashboardService** (`src/app/services/dashboard.ts`)
Service principal pour récupérer les données du dashboard depuis l'API.

**Endpoints API attendus:**
- `GET /api/dashboard/stats` - Statistiques principales
- `GET /api/dashboard/sales` - Données de ventes
- `GET /api/dashboard/recent-orders` - Dernières commandes
- `GET /api/dashboard/top-products` - Produits les plus vendus
- `GET /api/dashboard/sales-distribution` - Répartition des ventes
- `GET /api/dashboard/order-status` - Statut des commandes

**Données Mock Intégrées:**
Le service inclut des données mock pour chaque endpoint. Si l'API n'est pas disponible ou retourne une erreur, le service utilise automatiquement les données mock comme fallback.

### Composants Créés

#### 1. **KpiCards** (`src/app/components/dashboard/kpi-cards/`)
Affiche les cartes de statistiques clés (KPIs):
- Ventes totales
- Nombre de commandes
- Panier moyen
- Nouveaux clients
- Taux de conversion

#### 2. **SalesChart** (`src/app/components/dashboard/sales-chart/`)
Graphique linéaire affichant l'évolution des ventes:
- Utilise Chart.js pour le rendu
- Récupère les données de ventes du service
- Affiche les ventes par jour/semaine/mois (filtre interactif)

#### 3. **RecentOrders** (`src/app/components/dashboard/recent-orders/`)
Tableau affichant les 5 dernières commandes:
- Colonnes: ID, Client, Date, Montant, Statut, Actions
- Code couleur pour les différents statuts
- Gestion des données dynamiques

#### 4. **TopProducts** (`src/app/components/dashboard/top-products/`)
Tableau affichant les 5 produits les plus vendus:
- Colonnes: Produit, Ventes, Revenu
- Images des produits
- Données dynamiques

### Modifications du Dashboard Principal

Le composant Dashboard (`src/app/components/dashboard/dashboard.ts`) a été mis à jour pour:
- Importer tous les nouveaux composants
- Intégrer les composants dans le template
- Remplacer les données statiques par des appels dynamiques

## Installation des Dépendances

```bash
npm install chart.js
```

## Configuration du Backend

Pour que le dashboard fonctionne avec le backend réel, implémentez les endpoints suivants:

### 1. Statistiques (GET /api/dashboard/stats)
```json
{
  "totalSales": 45231.89,
  "totalOrders": 1234,
  "averageCart": 78.60,
  "newCustomers": 532,
  "conversionRate": 2.45
}
```

### 2. Données de Ventes (GET /api/dashboard/sales)
```json
[
  { "date": "01/05", "amount": 2100 },
  { "date": "02/05", "amount": 1800 },
  ...
]
```

### 3. Dernières Commandes (GET /api/dashboard/recent-orders)
```json
[
  {
    "id": "#10524",
    "customer": "Emma Dupont",
    "date": "31/05/2024",
    "amount": 299.97,
    "status": "delivered"
  },
  ...
]
```

### 4. Produits Populaires (GET /api/dashboard/top-products)
```json
[
  {
    "name": "Veste droite boutonnée",
    "sales": 432,
    "revenue": 12345.67,
    "image": "https://..."
  },
  ...
]
```

### 5. Répartition des Ventes (GET /api/dashboard/sales-distribution)
```json
[
  { "category": "Femme", "percentage": 52, "amount": 23514.18 },
  { "category": "Homme", "percentage": 28, "amount": 12645.32 },
  { "category": "Accessoires", "percentage": 12, "amount": 5423.83 }
]
```

### 6. Statut des Commandes (GET /api/dashboard/order-status)
```json
[
  { "status": "Livrées", "count": 842, "percentage": 68.2 },
  { "status": "Expédiées", "count": 192, "percentage": 15.6 },
  ...
]
```

## Utilisation

Le dashboard affiche automatiquement:
1. Les données mock si le backend n'est pas disponible
2. Les données réelles du backend dès qu'ils'agit disponible
3. Les erreurs de chargement sont loggées en console

## Test en Développement

Pour démarrer le serveur de développement:
```bash
npm start
```

Les données mock seront affichées jusqu'à ce que les endpoints API soient disponibles.

## Status des Commandes Supportés

- `delivered` - Livrée
- `shipped` - Expédiée
- `preparing` - En préparation
- `cancelled` - Annulée
- `pending` - En attente

## Styles et Réactivité

Tous les composants utilise le système CSS existant du dashboard et sont entièrement réactifs:
- Adaptés aux écrans mobiles
- Grille responsive
- Design cohérent avec le reste de l'application

