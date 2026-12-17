//this is state
/* const recipes = [
  {
    name: "pasta alfredo",
  },
  {
    name: "chicken fried steak",
  },
  {
    name: "mac n cheese",
  },
];

const recipeList = document.querySelector("#recipeList");

const render = () => {
  const html = recipes.map((ele) => {
    return `<h2>${ele.name}</h2>`;
  });
  recipeList.innerHTML = html.join("");
};
render();
 */
/////////////////////////////////
/* setTimeout(() => {
  console.log("in time out");
}, 5000);

console.log("second?"); */
/////////////////////////////////

let recipes = [];
let singleRecipe = null;

const recipeList = document.querySelector("#recipeList");
const singleRep = document.querySelector("#singleRep");

recipeList.addEventListener("click", async (event) => {
  if (event.target.classList.contains("rName")) {
    console.log(event.target.id);
    if (singleRecipe === null || event.target.id * 1 !== singleRecipe.id) {
      await fetchSingleRep(event.target.id);
    } else {
      console.log(singleRecipe.id);
      singleRecipe = null;
    }

    render();
  }
});

const fetchRecipes = async () => {
  try {
    const response = await fetch(
      "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2610-ftb-ct-web-pt/recipes",
    );
    const { data } = await response.json();
    console.log(data);
    recipes = data;
  } catch (error) {
    console.error(error);
  }
};

/* async function fetchRecipes () {

} */

const fetchSingleRep = async (id) => {
  try {
    const response = await fetch(
      `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2610-ftb-ct-web-pt/recipes/${id}`,
    );
    const { data } = await response.json();
    singleRecipe = data;
    console.log(singleRecipe);
  } catch (error) {
    console.log(error);
  }
};

//fetchSingleRep(13267)

const render = () => {
  const html = recipes.map((ele) => {
    return `<h2 class="rName" id=${ele.id}>${ele.name}</h2>`;
  });
  recipeList.innerHTML = html.join("");

  if (!singleRecipe) {
    singleRep.innerHTML = "Please select a recipe to view its details";
  } else {
    singleRep.innerHTML = `
        <div>
            <h2>${singleRecipe.name}</h2>
            <p>${singleRecipe.description}</p>
            <img src=${singleRecipe.imageUrl}/>
        </div>
      `;
  }
};

const init = async () => {
  await fetchRecipes();
  render();
};
init();
