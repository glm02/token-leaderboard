# 🏆 Token Leaderboard

Classement des développeurs qui consomment le plus de tokens via OpenRouter.

## 🚀 Stack

- **Next.js 14** - Framework React
- **Supabase** - Auth GitHub + Base de données
- **OpenRouter API** - Stats de consommation de tokens
- **Tailwind CSS** - Styling
- **Déploiement** - VPS + Cloudflare

## 📦 Installation

```bash
npm install
```

## 🔧 Configuration

1. Crée un projet Supabase
2. Active l'authentification GitHub dans Supabase
3. Copie `.env.local.example` vers `.env.local`
4. Remplis les variables d'environnement

```bash
cp .env.local.example .env.local
```

## 🗄️ Base de données

Crée la table `users` dans Supabase :

```sql
create table users (
  id uuid references auth.users primary key,
  github_username text unique not null,
  github_avatar_url text,
  openrouter_api_key text,
  total_tokens bigint default 0,
  total_requests bigint default 0,
  last_updated timestamp with time zone default timezone('utc'::text, now()),
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable Row Level Security
alter table users enable row level security;

-- Policies
create policy "Public access for all users"
  on users for select
  using (true);

create policy "Users can update their own data"
  on users for update
  using (auth.uid() = id);
```

## 🏃 Développement

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

## 🌐 Déploiement

### VPS + Cloudflare

1. Build le projet :
```bash
npm run build
```

2. Lance avec PM2 :
```bash
pm2 start npm --name "token-leaderboard" -- start
```

3. Configure Cloudflare en reverse proxy vers le port 3000.

## 📝 Licence

MIT
