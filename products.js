const lamps = [
  {
    name: "The Solstice Table Lamp",
    glaze: "Raw Oatmeal Stoneware · Natural Linen",
    dimensions: "14\" H × 9\" W",
    price: "$240"
  },
  {
    name: "The Ridge Bedside Lamp",
    glaze: "Toasted Iron Speckle · Warm Ivory Shade",
    dimensions: "11\" H × 7.5\" W",
    price: "$195"
  },
  {
    name: "The Meadow Floor Lamp",
    glaze: "Matte Chalk Clay · Drum Linen Shade",
    dimensions: "52\" H × 16\" W",
    price: "$460"
  }
];

const grid = document.getElementById("product-grid");
grid.innerHTML = lamps.map(lamp => `
  <article class="card">
    <div class="card-img">Lamp Photo</div>
    <h3>${lamp.name}</h3>
    <p class="meta">${lamp.glaze}<br>${lamp.dimensions}</p>
    <p class="price">${lamp.price}</p>
  </article>
`).join("");
