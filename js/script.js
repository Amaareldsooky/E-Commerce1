// Navbar
let title_navber = document.querySelector(".title_navber");

let home = document.querySelector(".home");
let shop = document.querySelector(".shop");
let collections = document.querySelector(".collections");
let about = document.querySelector(".about");

let links = document.querySelectorAll(".navber nav ul li a");

let link_1 = document.querySelector(".link_1");
let link_2 = document.querySelector(".link_2");
let link_3 = document.querySelector(".link_3");
let number_heart = document.querySelector(".number_heart");
let link_4 = document.querySelector(".link_4");
let number_cart = document.querySelector(".number_cart");

// Home Left — Product Information
let MEN = document.querySelector(".MEN");
let ESSENTIAL = document.querySelector(".ESSENTIAL");
let desc = document.querySelector(".desc");

let Price_before_discount = document.querySelector(".Price_before_discount");
let Price_after_discount = document.querySelector(".Price_after_discount");

// Colour
let text_color = document.querySelector(".text_color");
let COLOUR = document.querySelector(".COLOUR");
let text_chance = document.querySelector(".text_chance");

let color_white = document.querySelector(".color_white");
let color_black = document.querySelector(".color_black");
let color_gray = document.querySelector(".color_gray");
let color_beige = document.querySelector(".color_beige");

// Size
let size = document.querySelector(".size");
let size_Guide = document.querySelector(".size_Guide");

let size_S = document.querySelector(".size_S");
let size_M = document.querySelector(".size_M");
let size_L = document.querySelector(".size_L");
let size_XL = document.querySelector(".size_XL");
let size_XXL = document.querySelector(".size_XXL");

// Cart And Wishlist
let cart = document.querySelector(".cart");
let cart_a = document.querySelector(".cart a");

let wishlist = document.querySelector(".wishlist");
let wishlist_a = document.querySelector(".wishlist a");

// Home Right — Mood
let mood = document.querySelector(".mood");
let casual = document.querySelector(".casual");

// Images
let image1 = document.querySelector(".images_chance_1 img");
let image2 = document.querySelector(".images_chance_2 img");
let image3 = document.querySelector(".images_chance_3 img");
let image4 = document.querySelector(".images_chance_4 img");

// Benefits
let benefit = document.querySelectorAll(".benefit");
let benefit_i = document.querySelectorAll(".benefit i");
let benefit_p = document.querySelectorAll(".benefit p");

// All Divider Lines
let hr = document.querySelectorAll(".hr");

// White
color_white.onclick = function () {
  header.style.backgroundColor = "#F0F0F0";

  // Navbar
  title_navber.style.color = "#000";
  home.style.color = "#000";
  home.style.borderBottom = "3px solid #000";
  shop.style.color = "#000";
  collections.style.color = "#000";
  about.style.color = "#000";

  links.forEach(function (link) {
    link.style.color = "#000";
  });

  link_1.style.color = "#000";

  if (link_2) link_2.style.color = "#000";

  link_3.style.color = "#000";
  number_heart.style.backgroundColor = "#000";
  number_heart.style.color = "#fff";
  link_4.style.color = "#000";
  number_cart.style.backgroundColor = "#000";
  number_cart.style.color = "#fff";

  // Product Information
  MEN.style.color = "#000";
  ESSENTIAL.style.color = "#000";
  desc.style.color = "#818181";
  Price_before_discount.style.color = "#000";
  Price_after_discount.style.color = "#9d9b9b";

  // Colour
  COLOUR.style.color = "#000";
  text_chance.style.color = "#000";
  text_chance.textContent = "white";

  color_white.style.border = "3px solid #000";
  color_black.style.border = "3px solid transparent";
  color_gray.style.border = "3px solid transparent";
  color_beige.style.border = "3px solid transparent";

  // Size
  size.style.color = "#000";
  size_Guide.style.color = "#000";
  size_L.style.border = "1px solid #000";

  // Cart And Wishlist
  cart.style.border = "1px solid #000";
  cart_a.style.backgroundColor = "#000";
  cart_a.style.color = "#fff";

  wishlist.style.backgroundColor = "transparent";
  wishlist.style.border = "1px solid #000";
  wishlist_a.style.color = "#000";

  // Mood
  mood.style.color = "#000";
  casual.style.color = "#000";

  // Benefits
  benefit[1].style.borderLeft = "1px solid #000";
  benefit[1].style.borderRight = "1px solid #000";

  benefit_i.forEach(function (i) {
    i.style.color = "#000";
  });

  benefit_p.forEach(function (p) {
    p.style.color = "#000";
  });

  // Divider Lines
  hr.forEach(function (line) {
    line.style.backgroundColor = "#000";
  });
};

// Black
color_black.onclick = function () {
  header.style.backgroundColor = "#1A1A1A";

  // Navbar
  title_navber.style.color = "#fff";
  home.style.color = "#fff";
  home.style.borderBottom = "3px solid #fff";
  shop.style.color = "#fff";
  collections.style.color = "#fff";
  about.style.color = "#fff";

  links.forEach(function (link) {
    link.style.color = "#fff";
  });

  link_1.style.color = "#fff";

  if (link_2) link_2.style.color = "#fff";

  link_3.style.color = "#fff";
  number_heart.style.backgroundColor = "#fff";
  number_heart.style.color = "#000";
  link_4.style.color = "#fff";
  number_cart.style.backgroundColor = "#fff";
  number_cart.style.color = "#000";

  // Product Information
  MEN.style.color = "#fff";
  ESSENTIAL.style.color = "#fff";
  desc.style.color = "#fff";
  Price_before_discount.style.color = "#fff";
  Price_after_discount.style.color = "#fff";

  // Colour
  COLOUR.style.color = "#fff";
  text_chance.style.color = "#fff";
  text_chance.textContent = "black";

  color_white.style.border = "3px solid transparent";
  color_black.style.border = "3px solid #fff";
  color_gray.style.border = "3px solid transparent";
  color_beige.style.border = "3px solid transparent";

  // Size
  size.style.color = "#fff";
  size_Guide.style.color = "#fff";
  size_L.style.border = "1px solid #fff";

  // Cart And Wishlist
  cart.style.border = "1px solid #fff";
  cart_a.style.backgroundColor = "#fff";
  cart_a.style.color = "#000";

  wishlist.style.backgroundColor = "transparent";
  wishlist.style.border = "1px solid #fff";
  wishlist_a.style.color = "#fff";

  // Mood
  mood.style.color = "#fff";
  casual.style.color = "#fff";

  // Benefits
  benefit[1].style.borderLeft = "1px solid #fff";
  benefit[1].style.borderRight = "1px solid #fff";

  benefit_i.forEach(function (i) {
    i.style.color = "#fff";
  });

  benefit_p.forEach(function (p) {
    p.style.color = "#fff";
  });

  // Divider Lines
  hr.forEach(function (line) {
    line.style.backgroundColor = "#fff";
  });
};

// Gray
color_gray.onclick = function () {
  header.style.backgroundColor = "#9E9E9E";

  // Navbar
  title_navber.style.color = "#000";
  home.style.color = "#000";
  home.style.borderBottom = "3px solid #000";
  shop.style.color = "#000";
  collections.style.color = "#000";
  about.style.color = "#000";

  links.forEach(function (link) {
    link.style.color = "#000";
  });

  link_1.style.color = "#000";

  if (link_2) link_2.style.color = "#000";

  link_3.style.color = "#000";
  number_heart.style.backgroundColor = "#000";
  number_heart.style.color = "#fff";
  link_4.style.color = "#000";
  number_cart.style.backgroundColor = "#000";
  number_cart.style.color = "#fff";

  // Product Information
  MEN.style.color = "#000";
  ESSENTIAL.style.color = "#000";
  desc.style.color = "#000";
  Price_before_discount.style.color = "#000";
  Price_after_discount.style.color = "#000";

  // Colour
  COLOUR.style.color = "#000";
  text_chance.style.color = "#000";
  text_chance.textContent = "beige";

  color_white.style.border = "3px solid transparent";
  color_black.style.border = "3px solid transparent";
  color_gray.style.border = "3px solid transparent";
  color_beige.style.border = "3px solid #000";

  // Size
  size.style.color = "#000";
  size_Guide.style.color = "#000";
  size_L.style.border = "1px solid #000";

  // Cart And Wishlist
  cart.style.border = "1px solid #000";
  cart_a.style.backgroundColor = "#000";
  cart_a.style.color = "#fff";

  wishlist.style.backgroundColor = "transparent";
  wishlist.style.border = "1px solid #000";
  wishlist_a.style.color = "#000";

  // Mood
  mood.style.color = "#000";
  casual.style.color = "#000";

  // Benefits
  benefit[1].style.borderLeft = "1px solid #000";
  benefit[1].style.borderRight = "1px solid #000";

  benefit_i.forEach(function (i) {
    i.style.color = "#000";
  });

  benefit_p.forEach(function (p) {
    p.style.color = "#000";
  });

  // Divider Lines
  hr.forEach(function (line) {
    line.style.backgroundColor = "#000";
  });
};

// Beige
color_beige.onclick = function () {
  header.style.backgroundColor = "#C8B2A1";

  // Navbar
  title_navber.style.color = "#000";
  home.style.color = "#000";
  home.style.borderBottom = "3px solid #000";
  shop.style.color = "#000";
  collections.style.color = "#000";
  about.style.color = "#000";

  links.forEach(function (link) {
    link.style.color = "#000";
  });

  link_1.style.color = "#000";

  if (link_2) link_2.style.color = "#000";

  link_3.style.color = "#000";
  number_heart.style.backgroundColor = "#000";
  number_heart.style.color = "#fff";
  link_4.style.color = "#000";
  number_cart.style.backgroundColor = "#000";
  number_cart.style.color = "#fff";

  // Product Information
  MEN.style.color = "#000";
  ESSENTIAL.style.color = "#000";
  desc.style.color = "#000";
  Price_before_discount.style.color = "#000";
  Price_after_discount.style.color = "#000";

  // Colour
  COLOUR.style.color = "#000";
  text_chance.style.color = "#000";
  text_chance.textContent = "beige";

  color_white.style.border = "3px solid transparent";
  color_black.style.border = "3px solid transparent";
  color_gray.style.border = "3px solid transparent";
  color_beige.style.border = "3px solid #000";

  // Size
  size.style.color = "#000";
  size_Guide.style.color = "#000";
  size_L.style.border = "1px solid #000";

  // Cart And Wishlist
  cart.style.border = "1px solid #000";
  cart_a.style.backgroundColor = "#000";
  cart_a.style.color = "#fff";

  wishlist.style.backgroundColor = "transparent";
  wishlist.style.border = "1px solid #000";
  wishlist_a.style.color = "#000";

  // Mood
  mood.style.color = "#000";
  casual.style.color = "#000";

  // Benefits
  benefit[1].style.borderLeft = "1px solid #000";
  benefit[1].style.borderRight = "1px solid #000";

  benefit_i.forEach(function (i) {
    i.style.color = "#000";
  });

  benefit_p.forEach(function (p) {
    p.style.color = "#000";
  });

  // Divider Lines
  hr.forEach(function (line) {
    line.style.backgroundColor = "#000";
  });
};

// border
let header = document.querySelector("header");
let images = document.querySelectorAll(".images_chance img");

images.forEach(function (image) {
  image.onclick = function () {
    header.style.backgroundImage = `url("${image.src}")`;

    images.forEach(function (img) {
      img.classList.remove("border");
    });

    image.classList.add("border");
  };
});

// header scroll
let navber = document.querySelector(".navber nav");

window.onscroll = function () {
  if (window.scrollY > 40) {
    navber.style.backgroundColor = "white";
    navber.style.zIndex = "100";
    navber.style.width = "90%";
    navber.style.padding = "15px";
    navber.style.borderRadius = "15px";
    navber.style.transition = ".5s ease";
  } else {
    navber.style.backgroundColor = "transparent";
    navber.style.zIndex = "100";
    navber.style.width = "94%";
    navber.style.padding = "0";
    navber.style.borderRadius = "0";
    navber.style.transition = ".5s ease";
  }
};

// search
let search = document.querySelector(".search");
let xmark = document.querySelector(".fa-xmark");
let sistrix = document.querySelector(".fa-sistrix");

sistrix.onclick = function () {
  search.style.opacity = "1";
  search.style.visibility = "visible";
  search.style.pointerEvents = "auto";
  search.style.transition = "1s ease";
};

xmark.onclick = function () {
  search.style.opacity = "0";
  search.style.visibility = "hidden";
  search.style.pointerEvents = "none";
};

// search product
let searchInput = document.querySelector(".input_search input");

function searchProducts() {
  let newProduct = Cart.filter(function (e) {
    return e.name.toLowerCase().includes(searchInput.value.toLowerCase());
  });

  renderProducts(newProduct);
}

searchInput.addEventListener("input", searchProducts);

// navber
let menuNav = document.querySelector(".navber nav");
let menuBars = document.querySelector(".icons_hidden .fa-bars");
let menuClose = document.querySelector(".icons_hidden .fa-x");

menuBars.addEventListener("click", function () {
  menuNav.classList.add("menu-open");
});

menuClose.addEventListener("click", function () {
  menuNav.classList.remove("menu-open");
});

// Products
const Cart = [
  {
    id: 1,
    name: "ESSENTIAL T-SHIRT",
    category: "T-Shirts",
    color: "White",
    sizes: ["S", "M", "L"],
    price: 29,
    image: "img/image1.png",
    image_1: "img/image18.png",
    image_2: "img/image19.png",
    image_3: "img/image20.png",
    off: "20%"
  },
  {
    id: 2,
    name: "ESSENTIAL T-SHIRT",
    category: "T-Shirts",
    color: "Black",
    sizes: ["M", "L", "XL"],
    price: 29,
    image: "img/image7.png",
    image_1: "img/image21.png",
    image_2: "img/image22.png",
    image_3: "img/image23.png",
    off: "25%"
  },
  {
    id: 3,
    name: "ESSENTIAL T-SHIRT",
    category: "T-Shirts",
    color: "Gray",
    sizes: ["S", "L", "XXL"],
    price: 29,
    image: "img/image8.png",
    image_1: "img/image24.png",
    image_2: "img/image25.png",
    image_3: "img/image26.png",
    off: "30%"
  },
  {
    id: 4,
    name: "OVERSIZED T-SHIRT",
    category: "Oversized",
    color: "Beige",
    sizes: ["M", "L", "XL", "XXL"],
    price: 35,
    image: "img/image9.png",
    image_1: "img/image27.png",
    image_2: "img/image28.png",
    image_3: "img/image29.png",
    off: "10%"
  },
  {
    id: 5,
    name: "OVERSIZED T-SHIRT",
    category: "Oversized",
    color: "White",
    sizes: ["S", "M", "L"],
    price: 35,
    image: "img/image10.png",
    image_1: "img/image30.png",
    image_2: "img/image31.png",
    image_3: "img/image32.png",
    off: "15%"
  },
  {
    id: 6,
    name: "OVERSIZED T-SHIRT",
    category: "Oversized",
    color: "Black",
    sizes: ["L", "XL", "XXL"],
    price: 39,
    image: "img/image11.png",
    image_1: "img/image33.png",
    image_2: "img/image34.png",
    image_3: "img/image35.png",
    off: "20%"
  },
  {
    id: 7,
    name: "LONG SLEEVE T-SHIRT",
    category: "Long Sleeve",
    color: "Gray",
    sizes: ["S", "M", "XL"],
    price: 42,
    image: "img/image12.png",
    image_1: "img/image36.png",
    image_2: "img/image37.png",
    image_3: "img/image38.png",
    off: "25%"
  },
  {
    id: 8,
    name: "LONG SLEEVE T-SHIRT",
    category: "Long Sleeve",
    color: "Beige",
    sizes: ["M", "L", "XXL"],
    price: 42,
    image: "img/image13.png",
    image_1: "img/image39.png",
    image_2: "img/image40.png",
    image_3: "img/image41.png",
    off: "30%"
  },
  {
    id: 9,
    name: "LONG SLEEVE T-SHIRT",
    category: "Long Sleeve",
    color: "White",
    sizes: ["S", "L", "XL"],
    price: 45,
    image: "img/image14.png",
    image_1: "img/image42.png",
    image_2: "img/image43.png",
    image_3: "img/image44.png",
    off: "15%"
  },
  {
    id: 10,
    name: "CLASSIC POLO",
    category: "Polo",
    color: "Black",
    sizes: ["M", "L", "XL"],
    price: 49,
    image: "img/image15.png",
    image_1: "img/image45.png",
    image_2: "img/image46.png",
    image_3: "img/image47.png",
    off: "20%"
  },
  {
    id: 11,
    name: "CLASSIC POLO",
    category: "Polo",
    color: "Gray",
    sizes: ["S", "M", "XXL"],
    price: 49,
    image: "img/image16.png",
    image_1: "img/image48.png",
    image_2: "img/image49.png",
    image_3: "img/image50.png",
    off: "25%"
  },
  {
    id: 12,
    name: "CLASSIC POLO",
    category: "Polo",
    color: "Beige",
    sizes: ["L", "XL", "XXL"],
    price: 55,
    image: "img/image17.png",
    image_1: "img/image51.png",
    image_2: "img/image52.png",
    image_3: "img/image53.png",
    off: "30%"
  }
];

const card = document.querySelector("#shop .cards");

// عرض المنتجات
function renderProducts(products) {
  card.innerHTML = `
    <div class="products-count">
      <span>${Cart.length} Products</span>
    </div>
  `;

  products.forEach((e) => {
    card.innerHTML += `
      <div
        class="Card card_${e.id}"
        data-category="${e.category}"
        data-color="${e.color}"
        data-sizes="${e.sizes.join(",")}"
      >
        <div class="card_image">
          <img src="${e.image}">

          <div class="text_hidden">${e.off} OFF</div>

          <button
            type="button"
            class="favorite-btn"
            data-id="${e.id}"
            aria-label="Add to favorites"
          >
            <i class="fa-regular fa-heart"></i>
          </button>
        </div>

        <div class="card_content">
          <div>
            <!-- Button trigger modal -->
            <h5
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal_${e.id}"
            >
              ${e.name}
            </h5>

            <!-- Modal -->
            <div
              class="modal fade"
              id="exampleModal_${e.id}"
              tabindex="-1"
              aria-label="${e.name}"
              aria-hidden="true"
            >
              <div class="modal-dialog">
                <div class="modal-content">

                  <div class="modal-header">
                    <button
                      type="button"
                      class="btn-close"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                    ></button>
                  </div>

                  <div class="modal-body">
                    <div class="cart_shop_1">

                      <div class="cart_shop_images">
                        <div class="images">
                          <button class="images_1 active" type="button">
                            <img src="${e.image}" alt="Front view">
                          </button>

                          <button class="images_2" type="button">
                            <img src="${e.image_1}" alt="Back view">
                          </button>

                          <button class="images_3" type="button">
                            <img src="${e.image_2}" alt="Side view">
                          </button>

                          <button class="images_4" type="button">
                            <img src="${e.image_3}" alt="T-shirt details">
                          </button>
                        </div>

                        <div class="main_image">
                          <span class="new_badge">
                            <span></span>
                            New
                          </span>

                          <button class="gallery_favorite" type="button">
                            ♡
                          </button>

                          <img
                            class="product_image"
                            src="${e.image}"
                            alt="Front view"
                          >

                          <button class="expand_image" type="button">
                            ⛶
                          </button>
                        </div>
                      </div>

                      <div class="cart_shop_text">
                        <h1>${e.name}</h1>

                        <p class="description">
                          A clean, oversized fit made for everyday comfort. <br>
                          Crafted from premium cotton with a soft touch <br>
                          and a timeless look.
                        </p>

                        <div class="price_row">
                          <span class="price">$${e.price.toFixed(2)}</span>
                          <del class="old_price">$39.00</del>
                          <span class="discount">${e.off} OFF</span>
                        </div>

                        <div class="rating">
                          <div class="stars">
                            <i class="fa-solid fa-star" aria-hidden="true"></i>
                            <i class="fa-solid fa-star" aria-hidden="true"></i>
                            <i class="fa-solid fa-star" aria-hidden="true"></i>
                            <i class="fa-solid fa-star" aria-hidden="true"></i>
                            <i class="fa-solid fa-star" aria-hidden="true"></i>
                          </div>

                          <span class="rating-text">
                            4.8 (124 reviews)
                          </span>
                        </div>

                        <form>
                          <div class="size_header">
                            <p class="option-title" id="size-title">Size</p>

                            <a href="#size-guide" class="size-guide">
                              <i
                                class="fa-solid fa-ruler"
                                aria-hidden="true"
                              ></i>

                              Size Guide
                            </a>
                          </div>

                          <div
                            class="sizes"
                            role="group"
                            aria-labelledby="size-title"
                          >
                            <label class="size_option">
                              <span>S</span>
                            </label>

                            <label class="size_option">
                              <span>M</span>
                            </label>

                            <label class="size_option">
                              <span class="L">L</span>
                            </label>

                            <label class="size_option">
                              <span>XL</span>
                            </label>

                            <label class="size_option">
                              <span>XXL</span>
                            </label>
                          </div>

                          <div class="actions">
                            <button type="button" class="add_to_cart">
                              <i
                                class="fa-solid fa-bag-shopping"
                                aria-hidden="true"
                              ></i>

                              Add to Cart
                            </button>

                            <button
                              type="button"
                              class="favorite"
                              aria-label="Add to favorites"
                            >
                              <i
                                class="fa-regular fa-heart"
                                aria-hidden="true"
                              ></i>
                            </button>
                          </div>
                        </form>

                        <div class="benefits">
                          <div class="benefit">
                            <i
                              class="fa-solid fa-truck"
                              aria-hidden="true"
                            ></i>

                            <div>
                              <h3>Free Shipping</h3>
                              <p>On orders over $50</p>
                            </div>
                          </div>

                          <div class="benefit">
                            <i
                              class="fa-solid fa-arrows-rotate"
                              aria-hidden="true"
                            ></i>

                            <div>
                              <h3>Easy Returns</h3>
                              <p>Within 14 days</p>
                            </div>
                          </div>

                          <div class="benefit">
                            <i
                              class="fa-solid fa-shield-halved"
                              aria-hidden="true"
                            ></i>

                            <div>
                              <h3>Secure Payment</h3>
                              <p>100% protected</p>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

          <p class="product_color">${e.color}</p>

          <p class="price">$${e.price.toFixed(2)}</p>

          <button
            type="button"
            class="add-to-cart"
            data-id="${e.id}"
          >
            <i class="fa-solid fa-bag-shopping"></i>
            ADD TO CART
          </button>
        </div>
      </div>
    `;
  });
}

renderProducts(Cart);

// Category Filter
let checkboxes = document.querySelectorAll(
  '.category-option input[name="category"]'
);

let cards = document.querySelectorAll(".cards .Card");

let category = "All";
let selectedSize = "all";

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", function () {
    category = this.nextElementSibling.innerText.trim();

    cards.forEach((card, index) => {
      if (
        (category == "All" || Cart[index].category == category) &&
        (selectedSize == "all" || Cart[index].sizes.includes(selectedSize))
      ) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Size Filter
let sizeInputs = document.querySelectorAll(".size-options input");

sizeInputs.forEach((checkbox) => {
  checkbox.addEventListener("change", function () {
    let size = this.nextElementSibling.innerText.trim();

    selectedSize = size;

    cards.forEach((card, index) => {
      if (
        Cart[index].sizes.includes(size) &&
        (category == "All" || Cart[index].category == category)
      ) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Clear All
let clearAll = document.querySelector("#clearAll");

clearAll.addEventListener("click", function () {
  category = "All";
  selectedSize = "all";

  checkboxes.forEach(function (checkbox) {
    checkbox.checked = checkbox.value == "all";
  });

  sizeInputs.forEach(function (checkbox) {
    checkbox.checked = false;
  });

  cards.forEach(function (card) {
    card.style.display = "block";
  });
});

// change image
document.querySelectorAll(".cart_shop_1").forEach(function (cart_shop) {
  let product_image = cart_shop.querySelector(".product_image");

  let product_images = cart_shop.querySelectorAll(".images button img");

  product_images.forEach(function (image) {
    image.onclick = function () {
      product_image.src = image.src;
    };
  });
});

// Shopping Cart
let shoppingCart = [];

let productSizes = {};

let homeSize = "L";
let homeColor = "White";

// عرض منتجات السلة وتحديث الحسابات
function renderShoppingCart() {
  let total = 0;
  let count = 0;

  let cartItems = document.querySelector("#cart-items");

  cartItems.innerHTML = "";

  shoppingCart.forEach(function (item, index) {
    total += item.price * item.quantity;
    count += item.quantity;

    cartItems.innerHTML += `
      <tr>
        <td>
          <div class="cart-item-info">
            <img src="${item.image}" alt="${item.name}">

            <div>
              <strong>${item.name}</strong>

              <p>${item.color} / ${item.size}</p>

              <button type="button" data-remove="${index}">
                Remove
              </button>
            </div>
          </div>
        </td>

        <td>$${item.price.toFixed(2)}</td>

        <td>
          <div class="cart-quantity">
            <button
              type="button"
              data-change="-1"
              data-index="${index}"
              aria-label="Decrease quantity"
              ${item.quantity === 1 ? "disabled" : ""}
            >
              −
            </button>

            <span>${item.quantity}</span>

            <button
              type="button"
              data-change="1"
              data-index="${index}"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </td>

        <td>$${(item.price * item.quantity).toFixed(2)}</td>
      </tr>
    `;
  });

  document.querySelector("#cart-empty").hidden = shoppingCart.length > 0;

  document.querySelector("#cart-count").textContent = count;

  document.querySelector(".number_cart").textContent = count;

  document.querySelector("#cart-subtotal").textContent =
    "$" + total.toFixed(2);

  document.querySelector("#cart-total").textContent =
    "$" + total.toFixed(2);

  document.querySelector("#checkout-btn").disabled = count === 0;
}

// إضافة المنتج للسلة
function addShoppingProduct(product, selectedProductSize) {
  if (!product || !product.sizes.includes(selectedProductSize)) return;

  let existing = shoppingCart.find(function (item) {
    return item.id === product.id && item.size === selectedProductSize;
  });

  if (existing) {
    existing.quantity++;
  } else {
    shoppingCart.push({
      ...product,
      size: selectedProductSize,
      quantity: 1
    });
  }

  renderShoppingCart();
}

// إظهار المقاسات المتاحة لكل منتج
function prepareCartSizes() {
  document.querySelectorAll(".Card").forEach(function (productCard) {
    let product = Cart.find(function (item) {
      return (
        item.id ===
        Number(productCard.querySelector(".add-to-cart").dataset.id)
      );
    });

    productCard.querySelectorAll(".size_option").forEach(function (option) {
      let value = option.textContent.trim();

      option.hidden = !product.sizes.includes(value);

      option.classList.toggle(
        "cart-size-selected",
        productSizes[product.id] === value
      );
    });
  });
}

// اختيار المقاس والإضافة والحذف وتغيير الكمية
document.addEventListener("click", function (event) {
  let option = event.target.closest(".size_option");

  if (option) {
    let productCard = option.closest(".Card");

    let id = Number(
      productCard.querySelector(".add-to-cart").dataset.id
    );

    productSizes[id] = option.textContent.trim();

    prepareCartSizes();
  }

  let addButton = event.target.closest(".add-to-cart, .add_to_cart");

  if (addButton) {
    let productCard = addButton.closest(".Card");

    let id = Number(
      productCard.querySelector(".add-to-cart").dataset.id
    );

    let product = Cart.find(function (item) {
      return item.id === id;
    });

    // الإضافة مباشرة بدون فتح تفاصيل المنتج
    if (!productSizes[id]) {
      productSizes[id] = product.sizes.includes("L")
        ? "L"
        : product.sizes[0];

      prepareCartSizes();
    }

    addShoppingProduct(product, productSizes[id]);

    let oldText = addButton.innerHTML;

    addButton.textContent = "Added to cart ✓";

    setTimeout(function () {
      addButton.innerHTML = oldText;
    }, 1000);
  }

  let remove = event.target.closest("[data-remove]");

  if (remove) {
    shoppingCart.splice(Number(remove.dataset.remove), 1);

    renderShoppingCart();
  }

  let change = event.target.closest("[data-change]");

  if (change) {
    let item = shoppingCart[Number(change.dataset.index)];

    item.quantity = Math.max(
      1,
      item.quantity + Number(change.dataset.change)
    );

    renderShoppingCart();
  }
});

// اختيار مقاس منتج الهيدر
document.querySelectorAll(".Size_measurements div").forEach(function (option) {
  option.addEventListener("click", function () {
    homeSize = option.textContent.trim();

    document.querySelectorAll(".Size_measurements div").forEach(function (item) {
      item.style.backgroundColor = item === option ? "#000" : "#fff";
      item.style.color = item === option ? "#fff" : "#000";
    });
  });
});

// حفظ اللون المختار في الهيدر
["white", "black", "gray", "beige"].forEach(function (colour) {
  document.querySelector(".color_" + colour).addEventListener("click", function () {
    homeColor = colour.charAt(0).toUpperCase() + colour.slice(1);
  });
});

// إضافة منتج الهيدر للسلة
cart_a.addEventListener("click", function (event) {
  event.preventDefault();

  let product = Cart.find(function (item) {
    return item.category === "T-Shirts" && item.color === homeColor;
  });

  if (!product) {
    product = Cart.find(function (item) {
      return item.color === homeColor;
    });
  }

  if (!product.sizes.includes(homeSize)) {
    alert("Available sizes: " + product.sizes.join(", "));
    return;
  }

  addShoppingProduct(product, homeSize);

  bootstrap.Modal.getOrCreateInstance(
    document.querySelector("#staticBackdrop")
  ).show();
});

// تحديث المقاسات بعد إعادة عرض المنتجات أثناء البحث
new MutationObserver(prepareCartSizes).observe(
  document.querySelector(".cards"),
  {
    childList: true
  }
);

prepareCartSizes();
renderShoppingCart();