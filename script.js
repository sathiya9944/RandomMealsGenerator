async function getMeal() {
        try {
          const response = await fetch(
            "https://api.freeapi.app/api/v1/public/meals",
            { headers: { accept: "application/json" } }
          );

          const apiResponse = await response.json();

          const meals = apiResponse.data.data;

          const randomIndex = Math.floor(Math.random() * meals.length);
          const meal = meals[randomIndex];

          document.getElementById("mealName").innerText = meal.strMeal;
          document.getElementById("mealImg").src = meal.strMealThumb;
          document.getElementById(
            "mealInfo"
          ).innerText = `${meal.strCategory} | ${meal.strArea}`;
        } catch (error) {
          console.error("Error fetching meal:", error);
        }
      }
