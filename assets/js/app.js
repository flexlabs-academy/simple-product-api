// Simple Product API Viewer - Student Starter
// Focus practice:
// 1. Request using JavaScript
// 2. Response handling
// 3. JSON overview
// 4. Frontend to backend data flow
// 5. AI API integration concept

const loadProductsBtn = document.getElementById("loadProductsBtn");
const clearBtn = document.getElementById("clearBtn");
const aiSuggestionBtn = document.getElementById("aiSuggestionBtn");

const productList = document.getElementById("productList");
const productCount = document.getElementById("productCount");
const jsonPreview = document.getElementById("jsonPreview");
const message = document.getElementById("message");
const aiResult = document.getElementById("aiResult");

// TODO 1:
// Create an async function named loadProducts().
// This function will request product data from api/products.php using fetch().
async function loadProducts() {
  setMessage("Loading products from backend...", "info");

  try {
    // TODO 2:
    // Send request to backend API using fetch().
    // Example:
    // const response = await fetch("api/products.php");

    // TODO 3:
    // Convert API response into JSON.
    // Example:
    // const result = await response.json();

    // TODO 4:
    // Show raw JSON response using renderJsonPreview(result).

    // TODO 5:
    // If request is successful, display products using renderProducts(result.data).
    // If request fails, show error message.

    console.log("TODO: implement loadProducts() logic here.");
  } catch (error) {
    setMessage("Failed to connect to backend API.", "error");
    renderJsonPreview({ error: error.message });
  }
}

// TODO 6:
// Create an async function named loadAiSuggestion().
// This function will request mock AI suggestion from api/ai-suggestion.php.
async function loadAiSuggestion() {
  aiResult.textContent = "Generating suggestion...";

  try {
    // TODO:
    // const response = await fetch("api/ai-suggestion.php");
    // const result = await response.json();
    // aiResult.textContent = result.suggestion;

    console.log("TODO: implement AI suggestion request here.");
  } catch (error) {
    aiResult.textContent = "Failed to generate AI suggestion.";
  }
}

function renderProducts(products) {
  productCount.textContent = `${products.length} products`;

  if (!products.length) {
    productList.className = "product-grid empty-state";
    productList.innerHTML = "<p>No product data found.</p>";
    return;
  }

  productList.className = "product-grid";
  productList.innerHTML = products
    .map((product) => {
      return `
        <article class="product-card">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-meta">
            <span class="meta-pill">Price: Rp${formatNumber(product.price)}</span>
            <span class="meta-pill">Stock: ${product.stock}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderJsonPreview(data) {
  jsonPreview.textContent = JSON.stringify(data, null, 2);
}

function setMessage(text, type = "info") {
  message.textContent = text;
  message.className = `message is-${type}`;
}

function clearResult() {
  productCount.textContent = "0 products";
  productList.className = "product-grid empty-state";
  productList.innerHTML = "<p>Product data will appear here.</p>";
  renderJsonPreview({ message: "API response will appear here" });
  setMessage("Click “Load Products” to request data from backend.", "info");
  aiResult.textContent = "AI suggestion will appear here.";
}

function formatNumber(value) {
  return Number(value).toLocaleString("id-ID");
}

loadProductsBtn.addEventListener("click", loadProducts);
clearBtn.addEventListener("click", clearResult);
aiSuggestionBtn.addEventListener("click", loadAiSuggestion);
