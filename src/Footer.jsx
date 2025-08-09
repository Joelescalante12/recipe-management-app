import { useEffect, useState } from "react";

function Footer({ data, onUpdateRecipe, onDeleteFromCollection, onFavorite }) {
    
    const [IsEditing, setIsEditing] = useState(-1);
    const [isToggle, setToggle] = useState(false);
    const [name, setName] = useState();
    const [test, settest] = useState({});
    const [favorite, SetFavorite] = useState(false);

    
    const modifyButton = (index,recipe) => {//modifica todos los elementos arregalo
        setIsEditing(index);

        setName(data[index].name);
        
        settest({ ...recipe });
        
    }
   
    const DeleteButton = (recipe) => {
        onDeleteFromCollection(recipe.name);
    }

    const handleAcceptEdit = () => {
        if (IsEditing !== -1 && name.trim() !== '') { // Check if editing and name is not empty
        
            // Call the function passed down from Management
            onUpdateRecipe(IsEditing, name); // Pass index and the new name
        
            // Exit editing mode
            setToggle(false);
            setIsEditing(-1);
            setName(''); // Clear the local input state
        } else if (name.trim() === '') {
            alert("Recipe name cannot be empty.");
        }

    }

    const handleToggle = () => {
        setToggle(!isToggle);
    }

    
    function handleInputChange(e){
        setName(e.target.value);
        
    }
    
    const onKeyEnter = (e) => {
        if (e.key === 'Enter') {
            settest(prevTest => ({ ...prevTest, name: name }));
            handleToggle();
        }
    }
    
    const handleCancelButton = () => {
        setIsEditing(-1);
    }
    
    const handlefavorite = (recipeName) => {
        onFavorite(recipeName);
    }

    return (
        <div className="footer">
            <ol>
                {data.map((recipe, index) => {
                    //const image = recipe.Isfavorite ? "https://cdn-icons-png.flaticon.com/512/18996/18996811.png" : "https://www.svgrepo.com/show/533052/star.svg";

                    if (IsEditing === index) {
                        return (

                            <li key={index} className={`recipe-list-item recipe-list-item-${index}`}>
                                <span>Name: {isToggle ? <input type="text"
                                                        value={name}
                                                        onKeyDown={(e) =>onKeyEnter(e,recipe)}
                                                        onChange={handleInputChange}
                                                        onBlur={() => handleAcceptEdit(recipe)}
                                                        onDragEnter={() => handleAcceptEdit(recipe)} /> : <u onClick={handleToggle}>{test.name}</u>  }
                                 &nbsp;type: <u>{recipe.type}</u> Preparation time: <u>{recipe.time}</u> Dificulty level: <u>{recipe.difficulty}</u></span>
                                {/* <span>Name: Currry Cuisine type: Hotking Preparation time: 20 hours Dificulty level: 2</span> */}
                                <button onClick={() => handleAcceptEdit(recipe)} className="accept">Accept</button>
                                <button onClick={() => handleCancelButton(recipe,index)} className="cancel">Cancel</button>
                            </li>
                        );
                    } else {
                        return (<li key={index} className={`recipe-list-item recipe-list-item-${index}`}>
                            <span>Name: {recipe.name} type: {recipe.type} Preparation time: {recipe.time} Dificulty level: {recipe.difficulty}</span>
                            {/* <span>Name: Currry Cuisine type: Hotking Preparation time: 20 hours Dificulty level: 2</span> */}
                            <button onClick={() => modifyButton(index, recipe)} className="modify">Modify</button>
                            <button onClick={() => DeleteButton(recipe)} className="delete">Delete</button>
                            <img  onClick={() => handlefavorite(recipe.name)} width={25} height={25} src={recipe.Isfavorite ? 
                                                            "https://cdn-icons-png.flaticon.com/512/18996/18996811.png" : 
                                                            "https://www.svgrepo.com/show/533052/star.svg"} alt="Favorite icon" />
                        </li>);
                    }
                })
                }

            </ol>
        </div>
    );
}
export default Footer;






///-------------------------------------------------------------------------



// return (
//     <div className="footer">
//         <ol >
//             {data.map((recipe, index) => (
//                 <li key={index} className={`recipe-list-item recipe-list-item-${index}`}>
//                     {IsEditing === index ? (
//                         <>
//                             <span>Name: {recipe.name} type: {recipe.type} Preparation time: {recipe.time} Dificulty level: {recipe.difficulty}</span>
//                             {/* <span>Name: Currry Cuisine type: Hotking Preparation time: 20 hours Dificulty level: 2</span> */}
//                             <button onClick={() => modifyButton(index)} className="modify">Modify</button>
//                             <button className="delete">Delete</button>
//                         </>


//                     ) : (<>

//                         <span>Name: {recipe.name} type: <u>{recipe.type}</u> Preparation time: <u>{recipe.time}</u> Dificulty level: <u>{recipe.difficulty}</u></span>
//                         {/* <span>Name: Currry Cuisine type: Hotking Preparation time: 20 hours Dificulty level: 2</span> */}
//                         <button onClick={() => modifyButton(index) } className="modify">Accept</button>
//                         <button className="delete">Cancel</button>
//                     </>

//                     )}
//                 </li>
//             ))}
//         </ol>
//     </div>
// );
