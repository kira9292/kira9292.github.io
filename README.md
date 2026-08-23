# ⚡ Portfolio Web d'Abdoulkarim Ly (Standard Big Tech)

Un portfolio d'ingénieur moderne, minimaliste, ultra-rapide (< 100ms), dark-mode natif, orienté métriques et impact technique pour les Big Tech.

---

## 🚀 1. Tester en local immédiatement

Vous pouvez lancer le portfolio sur votre machine en 1 ligne de commande :

```bash
# Option 1 (Python) :
cd /Users/zoro008/Documents/redesigngithub/portfolio
python3 -m http.server 3000

# Option 2 (Node / Vite) :
cd /Users/zoro008/Documents/redesigngithub/portfolio
npm install
npm run dev
```
Ouvrez ensuite votre navigateur sur `http://localhost:3000`.

---

## 🌐 2. Comment le mettre en ligne gratuitement

### Méthode A : Sur GitHub Pages (`kira9292.github.io`)
1. Créez un nouveau repository public sur GitHub nommé : **`kira9292.github.io`**
2. Poussez les fichiers du dossier `portfolio/` à la racine de ce repository :
   ```bash
   cd /Users/zoro008/Documents/redesigngithub/portfolio
   git init
   git remote add origin https://github.com/kira9292/kira9292.github.io.git
   git add .
   git commit -m "feat: initial big tech portfolio release"
   git branch -M main
   git push -u origin main
   ```
3. Votre portfolio sera instantanément accessible à l'adresse : **`https://kira9292.github.io`**

### Méthode B : Sur Vercel (En 10 secondes)
1. Allez sur [vercel.com](https://vercel.com) et connectez votre compte GitHub `kira9292`.
2. Importez le repository de votre portfolio.
3. Cliquez sur **Deploy** : vous obtenez une URL personnalisée ultra-rapide (ex: `https://abdoulkarim-ly.vercel.app`).
