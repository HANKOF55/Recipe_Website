const searchButton = document.querySelector(".search-btn");
const searchBar = document.querySelector(".search-bar");
const recipieContainer = document.querySelector(".recipie-container");
const recipieCloseButton = document.querySelector(".recipie-close-button");
const recipieDetails = document.querySelector(".recipie-details");
const reciePopCard = document.querySelector(".recipiepopup");

const fetchdata = async(searchdata) => {
    recipieContainer.innerHTML = "<h2>Fetchin Recipies...</h2>"
    const url = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchdata}`);
    const response = await url.json()
    console.log(response.meals[0]);

    recipieContainer.innerHTML = ""
    response.meals.forEach((meal) => {
        const recipiediv = document.createElement('div');
        recipiediv.classList.add('recipie');
        recipiediv.innerHTML = `
            <img class="meal-img" src="${meal.strMealThumb}">
            <h3 class="meal-name">${meal.strMeal}</h3>
            <p class="meal-category">${meal.strArea}  ${meal.strCategory}</p> 
            `
        // <p>${meal.strInstructions}</p>
        const viewbtn = document.createElement('button');
        viewbtn.innerHTML = `<button class="view-btn"> View Recipie </button>`
        // viewbtn.classList.add('view-btn');
        recipiediv.appendChild(viewbtn);

        recipieContainer.appendChild(recipiediv);

        // ADDING EVENT LISTINER TO VIEW RECIPIE BUTTON

            viewbtn.addEventListener('click',(event)=>{
                openPopCard(meal); 
            });

            recipieCloseButton.addEventListener('click',()=>{
                reciePopCard.style.visibility = "hidden";
            })

    });

}

const openPopCard = (meal)=>{
    reciePopCard.style.visibility = "visible";
    let ingridients = getIngridients(meal);
    // <img class="meal-img" src="${meal.strMealThumb}">
    // <p class="meal-category">${meal.strArea}  ${meal.strCategory}</p> 
    recipieDetails.innerHTML = `
        <h3 class="meal-name">${meal.strMeal}</h3>
        <div class="wrapper-div"> 
        <p style="font-weight: 600;">Ingredients: </p>
        <p class="meal-ingridients"> ${ingridients}</p>
        <p style="font-weight: 600;">Instructions: </p>
        <p class "meal-instructin"> ${meal.strInstructions}<\p>
        </div>


        `
};

const getIngridients = (meal)=>{
    
    let ingridients = ""
    for(let i=1; i<=20 ; i++){
        const ingridient = meal[`strIngredient${i}`];
        if(ingridient){ 
            const measure = meal[`strMeasure${i}`];
            ingridients += `<li>${measure} ${ingridient}</li>`;
        }else{
            break;
        }
    }
    return ingridients;
}

searchButton.addEventListener('click',(event)=>{
    event.preventDefault();
    console.log("Button clicked");
    const searchdata = searchBar.value.trim();
    fetchdata(searchdata);

})