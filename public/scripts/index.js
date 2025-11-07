async function loadProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "<p>Loading products...</p>";

  try {
    const res = await fetch("/api/mock");
    const products = await res.json();

    grid.innerHTML = "";

    products.forEach((product) => {
      const card = document.createElement("div");
      card.className =
        "bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition";

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="w-full h-48 object-cover">
        <div class="p-4">
          <h3 class="text-lg font-semibold mb-2">${product.title}</h3>
          <p class="text-gray-600 text-sm mb-4">${product.description}</p>
          <button class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition">View Details</button>
        </div>
      `;

      grid.appendChild(card);
    });
  } catch (error) {
    grid.innerHTML = "<p class='text-red-600'>Failed to load products.</p>";
    console.error("Error fetching mock products:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadProducts);
