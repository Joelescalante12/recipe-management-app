// Management.jsx
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState, useEffect } from 'react';
import Footer from './Footer';
import Header from './Header';

function Management() {
    const [reCollection, setReCollection] = useState([{
        name: "Pizza",
        type: "Italian",
        time: "30 min",
        difficulty: "Easy"
    }]);
    // ... other state variables (nrecipe, cuisine, etc.) ...

    useEffect(() => {
        console.log("reCollection updated:", reCollection); // Log changes
    }, [reCollection]);

    function addToList() {
        // ... (keep your existing addToList logic)
        if (!nrecipe || !cuisine || !preparation || !difficulty) {
            alert("Please fill in all fields.");
            return;
        }
        setReCollection(e => [...e, { name: nrecipe, type: cuisine, time: preparation, difficulty: difficulty }]);
        setNRecipe("");
        setCusine("");
        setPreparation("");
        setDifficulty("");
    }

    // --- NEW FUNCTION TO HANDLE UPDATES ---
    function updateRecipe(indexToUpdate, newName) {
        setReCollection(currentCollection =>
            currentCollection.map((recipe, index) => {
                if (index === indexToUpdate) {
                    // Create a *new* object with the updated name
                    return { ...recipe, name: newName };
                }
                // Return the original object for other items
                return recipe;
            })
        );
    }
    // --- END NEW FUNCTION ---


    // ... other handler functions (handleRecipeName, etc.) ...
    function handleRecipeName(e) {
        setNRecipe(e.target.value);
    }
    function handleCuisineType(e) {
        setCusine(e.target.value);
    }
    function handlePreparationTime(e) {
        setPreparation(e.target.value);
    }
    function handleDifficultyLevel(e) {
        setDifficulty(e.target.value);
    }


    return (
        <>
            <Header />
            <div className="container2">
                {/* ... your form ... */}
                <form className='row g-3' action="#">
                    {/* ... form inputs ... */}
                     <div className="row-md-2">
                        <label className="" htmlFor="recipe">Recipe name</label>
                        <input onChange={handleRecipeName} value={nrecipe || ''} type="text" className='form-control' name="" id="recipe" />
                    </div>
                    <div className="row-md-2">
                        <label htmlFor="cuisine">Cuisine type</label>
                        <input onChange={handleCuisineType} value={cuisine || ''} type="text" className='form-control' id="cuisine" />
                    </div>
                    <div className="row-md-2">
                        <label htmlFor="preparation">Preparation time</label>
                        <input onChange={handlePreparationTime} value={preparation || ''} type="text" className='form-control' id="preparation" />
                    </div>
                    <div className="row-md-2">
                        <label htmlFor="difficulty">Difficulty level</label>
                        <select onChange={handleDifficultyLevel} value={difficulty || ''} name="" id="difficulty" className='form-control'>
                            <option value="">Select difficulty</option>
                            <option value="Easy">🟢 Easy</option>
                            <option value="Medium">🟡 Medium</option>
                            <option value="Hard">🔴 Hard</option>
                            <option value="Expert">🔥 Expert</option>
                        </select>
                    </div>
                </form>
                <button onClick={addToList}>Add</button>
            </div>
            {/* --- PASS THE NEW FUNCTION AS A PROP --- */}
            <Footer data={reCollection} onUpdateRecipe={updateRecipe} />
            {/* --- END PROP PASSING --- */}
        </>
    );
}
export default Management;
