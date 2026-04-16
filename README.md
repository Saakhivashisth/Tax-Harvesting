# 💸 Tax Loss Harvesting Tool

A responsive React-based interface that helps users visualize and optimize their capital gains through **tax loss harvesting**.

Built as part of a frontend internship assignment.

---

## 🌐 Live Demo

🔗 https://your-deployed-link.vercel.app

---

## 📸 Screenshots

### 💡 Light Mode

(Add screenshot here)

### 🌙 Dark Mode

(Add screenshot here)

---

## ⚙️ Features

* 📊 View **Pre vs Post Harvesting Capital Gains**
* 📉 Real-time updates on selecting/deselecting holdings
* 💰 Calculates **tax savings dynamically**
* 📋 Interactive holdings table with:

  * Select individual assets
  * Select all option
* 🌙 **Dark / Light mode toggle**
* 📱 Fully responsive design
* ⚡ Instant UI updates (no reload)

---

## 🧠 How It Works

### Pre-Harvesting

* Uses API data to show:

  * Short-term profits/losses
  * Long-term profits/losses
* Calculates:

  ```
  Net Gain = Profits - Losses
  Total Capital Gains = STCG + LTCG
  ```

### Post-Harvesting

* Updates dynamically when assets are selected:

  * Positive gains → added to profits
  * Negative gains → added to losses

### Savings

```
Savings = Pre-Harvesting Gains - Post-Harvesting Gains
```

Displayed only when savings > 0.

---

## 🛠️ Tech Stack

* ⚛️ React (Vite)
* 🎨 Tailwind CSS
* 🧠 JavaScript (ES6+)
* 📦 Mock APIs (Promises)

---

## 📁 Project Structure

```
src/
 ├── components/
 │   ├── GainsCard.jsx
 │   ├── HoldingsTable.jsx
 │
 ├── services/
 │   └── api.js
 │
 ├── utils/
 │   └── calculate.js
 │
 ├── App.jsx
 ├── main.jsx
```

---

## 🔌 Mock APIs

### Holdings API

Returns list of crypto assets with:

* Holdings
* Average Buy Price
* Current Price
* Short-term & Long-term gains

### Capital Gains API

Returns:

```json
{
  "stcg": { "profits": number, "losses": number },
  "ltcg": { "profits": number, "losses": number }
}
```

---

## 🚀 Setup Instructions

### 1. Clone the repo

```bash
git clone https://github.com/your-username/tax-harvesting.git
cd tax-harvesting
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run locally

```bash
npm run dev
```

---

## 🌙 Dark Mode

* Toggle available in UI
* Uses Tailwind `dark` class
* Theme persists using localStorage

---

## 📌 Assumptions

* All holdings are eligible for harvesting
* No transaction fees considered
* Mock API data is static
* Gains are directly added/subtracted without tax slabs

---

## ⭐ Bonus Implementations

* Dark/Light mode toggle
* Responsive UI
* Clean component structure
* Real-time updates
* Visual feedback on selection

---

## 🚀 Deployment

Deployed using **Vercel**

To deploy:

```bash
npm run build
```

Upload `dist/` folder or connect GitHub repo to Vercel.

---

## 🙌 Author

**Saakhi**

---

## 📬 Feedback

If you have any suggestions or improvements, feel free to reach out!

