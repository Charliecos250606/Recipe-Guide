const searchBtn = document.getElementById("search");
const recipeSearch = document.getElementById("search-recipe");
const recipePara = document.querySelector(".recipe-para");
const foodMenu = document.getElementById("food-menu");
const searchResult = document.getElementById("search-result");

searchBtn.addEventListener("click", searchRecipe);

async function searchRecipe() {
  try {
    const recipe = recipeSearch.value;
    console.log(recipe);

    if (!recipe) {
      return;
    }
    const url = `http://localhost:8081/search?query=${recipe}`;
    console.log(`url: ${url}`);

    const response = await fetch(url, { method: "GET" });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    searchResult.innerHTML = `<h2>Search results for "${recipeSearch.value}"</h2>
        <p>${data.results.length} recipes found</p>`;

    // displayResult(1);

    const pagination = document.querySelector(".pagination");
    const recipes = data.results;
    console.log(typeof recipes);
    const pages = Math.ceil(recipes.length / 12);
    for (let i = 1; i <= pages; i++) {
      const pageBtn = document.createElement("button");
      pageBtn.className = "page-btn";
      pageBtn.textContent = i;
      pagination.appendChild(pageBtn);
    }

    const pageBtns = document.querySelectorAll(".page-btn");
    pageBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        displayResult(Number(btn.textContent));
      });
    });

    // displayResult(1);

    function displayResult(page) {
      e.target = focus;
      foodMenu.textContent = "";
      const start = (page - 1) * 12;
      const end = start + 12;
      recipes.slice(start, end).forEach((recipe) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<img src="${recipe.image}" alt="" />
          <div class="info">
            <div>
              <h2>${recipe.title}</h2>
              <p class="summary">
                ${recipe.summary.slice(0, 70).concat("...")}
              </p>
            </div>
            <div>
              <div class="details">
                <p>
                  <span><i class="fa-regular fa-clock"></i></span> ${recipe.readyInMinutes} mins
                </p>
                <p>
                  <span><i class="fa-solid fa-user-group"></i></span> ${recipe.servings} servings
                </p>
                <p>
                  <span><i class="fa-solid fa-star"></i></span> 4.7
                </p>
              </div>
              <button>
                View Recipe
                <span><i class="fa-solid fa-arrow-right-long"></i></span>
              </button>
            </div>
          </div>`;
        foodMenu.appendChild(card);
      });
    }

    displayResult(1);

    // data.results.forEach((result) => {
    //   const card = document.createElement("div");
    //   card.className = "card";
    //   card.innerHTML = `<img src="${result.image}" alt="" />
    //       <div class="info">
    //         <div>
    //           <h2>${result.title}</h2>
    //           <p class="summary">
    //             ${result.summary.slice(0, 70).concat("...")}
    //           </p>
    //         </div>
    //         <div>
    //           <div class="details">
    //             <p>
    //               <span><i class="fa-regular fa-clock"></i></span> ${result.readyInMinutes} mins
    //             </p>
    //             <p>
    //               <span><i class="fa-solid fa-user-group"></i></span> ${result.servings} servings
    //             </p>
    //             <p>
    //               <span><i class="fa-solid fa-star"></i></span> 4.7
    //             </p>
    //           </div>
    //           <button>
    //             View Recipe
    //             <span><i class="fa-solid fa-arrow-right-long"></i></span>
    //           </button>
    //         </div>
    //       </div>`;
    //   foodMenu.appendChild(card);
    // });
  } catch (err) {
    console.log(err);
  }
}

// const pagination = document.querySelector(".pagination");
// const recipes = data.results;
// const pages = Math.ceil(recipes.length / 12);
// for (let i = 1; i <= pages; i++) {
//   const pageBtn = document.createElement("button");
//   pageBtn.className = "page-btn";
//   pageBtn.textContent = i;
//   pagination.appendChild(pageBtn);
// }

// const pageBtns = document.querySelectorAll(".page-btn");
// pageBtns.forEach((btn) => {
//   btn.addEventListener("click", () => {
//     displayResult(Number(btn.textContent));
//   });
// });

// function displayResult(page) {
//   foodMenu.textContent = "";
//   const start = (page - 1) * 12;
//   const end = start + 12;
//   recipes.slice(start, end).forEach((recipe) => {
//     const card = document.createElement("div");
//     card.className = "card";
//     card.innerHTML = `<img src="${result.image}" alt="" />
//           <div class="info">
//             <div>
//               <h2>${result.title}</h2>
//               <p class="summary">
//                 ${result.summary.slice(0, 70).concat("...")}
//               </p>
//             </div>
//             <div>
//               <div class="details">
//                 <p>
//                   <span><i class="fa-regular fa-clock"></i></span> ${result.readyInMinutes} mins
//                 </p>
//                 <p>
//                   <span><i class="fa-solid fa-user-group"></i></span> ${result.servings} servings
//                 </p>
//                 <p>
//                   <span><i class="fa-solid fa-star"></i></span> 4.7
//                 </p>
//               </div>
//               <button>
//                 View Recipe
//                 <span><i class="fa-solid fa-arrow-right-long"></i></span>
//               </button>
//             </div>
//           </div>`;
//     foodMenu.appendChild(card);
//   });
// }
