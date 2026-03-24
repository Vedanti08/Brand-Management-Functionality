let brands = JSON.parse(localStorage.getItem("brands")) || [];

function addBrand() {
  let name = document.getElementById("brandName").value;
  let company = document.getElementById("company").value;

  if (name === "") {
    alert("Enter brand name");
    return;
  }

  let brand = {
    id: Date.now(),
    name: name,
    company: company,
    is_active: true,
    created_at: new Date().toLocaleString()
  };

  brands.push(brand);
  localStorage.setItem("brands", JSON.stringify(brands));

  displayBrands();
}

function displayBrands() {
  let table = document.getElementById("brandTable");
  table.innerHTML = "";

  brands.forEach((b) => {
    table.innerHTML += `
      <tr>
        <td>${b.id}</td>
        <td>${b.name}</td>
        <td>${b.company}</td>
        <td>
          <button onclick="deleteBrand(${b.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteBrand(id) {
  brands = brands.filter(b => b.id !== id);
  localStorage.setItem("brands", JSON.stringify(brands));
  displayBrands();
}

function filterBrands() {
  let filter = document.getElementById("filter").value.toLowerCase();

  let filtered = brands.filter(b =>
    b.company.toLowerCase().includes(filter)
  );

  let table = document.getElementById("brandTable");
  table.innerHTML = "";

  filtered.forEach((b) => {
    table.innerHTML += `
      <tr>
        <td>${b.id}</td>
        <td>${b.name}</td>
        <td>${b.company}</td>
        <td>
          <button onclick="deleteBrand(${b.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

displayBrands();