// ================== THEME TOGGLE ==================
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
}
document.addEventListener("DOMContentLoaded", () => {
  setTheme(localStorage.getItem("theme") || "light");
});
themeToggle.addEventListener("click", () => {
  const newTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(newTheme);
});

// ================== TO-DO APP ==================
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task;
    span.onclick = () => span.classList.toggle("completed");
    li.appendChild(span);

    const del = document.createElement("button");
    del.textContent = "❌";
    del.className = "delete-btn";
    del.onclick = () => deleteTask(index);
    li.appendChild(del);

    taskList.appendChild(li);
  });
}
function addTask() {
  const value = taskInput.value.trim();
  if (value) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(value);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskInput.value = "";
    loadTasks();
  }
}
function deleteTask(index) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}
taskInput?.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});
loadTasks();

// ================== PRODUCT LISTING ==================
const products = [
  { 
    name: "Laptop", 
    category: "tech", 
    price: 1200, 
    rating: 4.5, 
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop" 
  },
  { 
    name: "Headphones", 
    category: "tech", 
    price: 200, 
    rating: 4.2, 
    img: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=600&auto=format&fit=crop" 
  },
  { 
    name: "Sneakers", 
    category: "fashion", 
    price: 80, 
    rating: 4.8, 
    img: "https://images.unsplash.com/photo-1606813902818-ef07e7c4d3d5?w=600&auto=format&fit=crop" 
  },
  { 
    name: "Jacket", 
    category: "fashion", 
    price: 150, 
    rating: 4.6, 
    img: "https://images.unsplash.com/photo-1535914254981-b5012eebbd15?w=600&auto=format&fit=crop" 
  },
  { 
    name: "Smartphone", 
    category: "tech", 
    price: 900, 
    rating: 4.7, 
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop" 
  }
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

function renderProducts() {
  let filtered = [...products];
  
  // filter
  if (categoryFilter.value !== "all") {
    filtered = filtered.filter(p => p.category === categoryFilter.value);
  }
  
  // sort
  if (sortFilter.value === "price") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortFilter.value === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  productList.innerHTML = "";
  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="product-img">
      <h3>${p.name}</h3>
      <p>💲 ${p.price}</p>
      <p>⭐ ${p.rating}</p>
      <button class="buy-btn">Buy Now</button>
    `;
    productList.appendChild(card);
  });

  // Enable image preview
  enableImagePreview();
}
categoryFilter?.addEventListener("change", renderProducts);
sortFilter?.addEventListener("change", renderProducts);
renderProducts();

// ================== IMAGE MODAL ==================
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const caption = document.getElementById("caption");
const closeModal = document.getElementById("closeModal");

function enableImagePreview() {
  document.querySelectorAll(".product-img").forEach(img => {
    img.onclick = function() {
      modal.style.display = "block";
      modalImg.src = this.src;
      caption.innerHTML = this.alt;
    }
  });
}
closeModal.onclick = function() {
  modal.style.display = "none";
};

// ================== CONTACT FORM ==================
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formMessage.textContent = "✅ Message Sent! I'll get back to you soon.";
    formMessage.classList.add("show");
    contactForm.reset();
    setTimeout(() => {
      formMessage.classList.remove("show");
      formMessage.textContent = "";
    }, 3000);
  });
}
