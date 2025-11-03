import React from "react";

function Recipes(){
    var[recipes,setRecipes]=React.useState([])
    fetch("https://dummyjson.com/recipes")
    .then((res)=>res.json())
    .then ((data)=>{
        console.log(data)
        setRecipes(data.recipes);
    });
   return (
    <div className="border border-2 border-dark p-2 m-2">
        <h1>Recipes</h1>
        <table className='border border-2 table table-striped'>
            <tr>
                <th>Name</th>
                <th>Servings</th>
                <th>Cuisine</th>
                <th>Calories</th>
                <th>Rating</th>
            </tr>
            <tbody>
                {
                    recipes.map((recipe)=>{
                        return(
                            <tr>
                                <td>{recipe.name}</td>
                                <td>{recipe.servings}</td>
                                <td>{recipe.cuisine}</td>
                                <td>{recipe.caloriesPerServing}</td>
                                <td>{recipe.rating}</td>
                                <img src={recipe.image} style={{width:"100px"}}/>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
    </div>
   )
}
export default Recipes;