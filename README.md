# Portfolio Web d'Abdoulkarim Ly (Standard Big Tech)

Un portfolio d'ingénieur moderne, minimaliste, ultra-rapide (< 100ms), dark-mode natif, orienté métriques et impact technique pour les Big Tech.

---

## 🌐 Déploiement en ligne — GitHub Pages

Le portfolio est configuré et déployé sur **GitHub Pages** :
👉 **[https://kira9292.github.io](https://kira9292.github.io)**

---

## 🚀 Tester en local

Vous pouvez lancer le portfolio sur votre machine en local :

```bash
# Option 1 (Python) :
cd portfolio
python3 -m http.server 3000

# Option 2 (Node / Vite) :
cd portfolio
npm install
npm run dev
```

Ouvrez ensuite votre navigateur sur `http://localhost:3000`.

---

## 📦 Structure du Portfolio

* `index.html` : Structure sémantique complète (Hero, Honors, Experience, Filterable Projects, Skills, Certifications, Contact).
* `style.css` : Design system Big Tech (Dark Mode par défaut, variables CSS, typographie Inter/JetBrains Mono, responsive).
* `app.js` : Logique de filtrage dynamique des projets, bascule de thème, et copie instantanée d'e-mail avec toast.
