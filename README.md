# 🎬 MovieSearch World

MovieSearch World is a simple and clean React application that allows users to search movies instantly using the **OMDB API**.
It displays movies in a responsive grid layout, shows details in a modal, and supports full pagination.

---

## 📌 **Features**

* 🔍 Search movies by title
* 📄 Paginated results (12 movies per page)
* 🖼️ Uniform movie card layout with fallback image
* 📱 Fully responsive Bootstrap grid
* 🔒 Environment variable support (`.env`)
* 🎞️ Movie details shown in a modal popup
* ⏳ Loading spinner while fetching data
* ⚠️ Proper client-side error handling

---

## 🗂️ **Project Structure**

```
src/
│
├── components/
│   ├── SearchBar.jsx        → Search input + button
│   ├── MovieGrid.jsx        → Shows movies in Bootstrap grid
│   ├── MovieCard.jsx        → Individual movie card UI
│   ├── MovieModal.jsx       → Popup with movie details
│   ├── Pagination.jsx       → Pagination UI
│
├── pages/
│   └── HomePage.jsx         → Main page logic
│
├── App.jsx                  → Root component
└── main.jsx                 → React entry point
```

---

## 🛠️ **Tools & Technologies Used**

* **React + Vite**
* **Bootstrap 5**
* **Axios**
* **OMDB API**
* **Environment Variables (.env)**

---

## 🔑 **Environment Variables**

Create a `.env` file in the project root:

```
VITE_OMDB_API_KEY=your_api_key_here
```

⚠️ Do NOT commit this file to GitHub.
Make sure `.env` is added in `.gitignore`.

---

## 📚 **Supported Search Queries**

You can search for **any movie title**, including partial keywords:

* `Avengers`
* `Batman`
* `Matrix`
* `Harry Potter`
* `Star`
* `Love`
* `Spider`

OMDB matches the query using a flexible `s=` parameter.

---

## ▶️ **How to Run the Project Locally**

### **1️⃣ Clone the repository**

```
git clone https://github.com/yourusername/your-repo.git
cd your-repo
```

---

### **2️⃣ Install dependencies**

```
npm install
```

---

### **3️⃣ Add `.env`**

```
VITE_OMDB_API_KEY=your_api_key_here
```

---

### **4️⃣ Start the development server**

```
npm run dev
```

Your app will run at:

```
http://localhost:5173/
```

---


## 🤝 Contributing

Feel free to fork the repo and submit pull requests. Improvements are always welcome!

---


🎉 *Enjoy exploring MovieSearch World!*
