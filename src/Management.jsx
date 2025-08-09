import 'bootstrap/dist/css/bootstrap.min.css';
import { useState, useEffect } from 'react';
import Footer from './Footer';
import Header from './Header';
function Management() {
    const [reCollection, setReCollection] = useState([
        {
            name: "Pizza",
            type: "Italian",
            time: "30 min",
            difficulty: "Easy",
            Isfavorite: false
        },
        {
            name: "Chicken Tikka Masala",
            type: "Indian",
            time: "45 min",
            difficulty: "Medium",
            Isfavorite: true
        },
        {
            name: "Sushi Rolls",
            type: "Japanese",
            time: "60 min",
            difficulty: "Hard",
            Isfavorite: false
        }
    ]);

    const [nrecipe, setNRecipe] = useState();
    const [cuisine, setCusine] = useState()
    const [preparation, setPreparation] = useState()
    const [difficulty, setDifficulty] = useState()
    const [test, setTest] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [difficultyFilter, setDifficultyFilter] = useState(""); // State for the difficulty filter dropdown
    const [filterList, setFilterList] = useState(false)


    useEffect(() => {
        // console.log(reCollection);
    }, [reCollection]);

    function filterthelist() {
        setFilterList(!filterList);
        // console.log(filterList);
    }

    if (filterList == true) {
        console.log("Danger");   
        console.log(filterList);     
    }
    else {
        console.log("comment:", filterList);
    }

    function toggleFavoriteStatus(recipeNameToToggle) {
        setReCollection(currentCollection =>
            currentCollection.map(recipe => {
                if (recipe.name === recipeNameToToggle) {
                    return { ...recipe, Isfavorite: !recipe.Isfavorite };
                }
                return recipe;
            })
        );
    }
    // --- NEW FUNCTION TO HANDLE SEARCH TERM UPDATES FROM HEADER ---
    function handleSearchTermChange(newSearchTerm) {
        setSearchTerm(newSearchTerm);
    }

    // Filter the collection based on the search term
    const displayedData = reCollection.filter(recipe => {
        const matchesSearchTerm = recipe.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDifficulty = difficultyFilter ? recipe.difficulty.toLowerCase() === difficultyFilter.toLowerCase() : true; // Handles empty filter
        const matchfilterlist = filterList ? recipe.Isfavorite == filterList : " ";
        console.log("matfiltered", matchfilterlist);
        // console.log(matchesSearchTerm, "matchesSearchTerm");
        // console.log(matchesDifficulty, "matchesDifficulty")
        return matchesSearchTerm && matchesDifficulty && matchfilterlist;
    });

    console.log(displayedData, "displayed");

    function handleFilteredData(e) {
        // const filterData = reCollection.filter(recipe =>
        // recipe.difficulty.toLowerCase().includes(e.target.value.toLowerCase())
        // );  
        // displayedData = filterData;
        setDifficultyFilter(e.target.value);
    }

    function handleDeleteFromCollection(name) {
        const deletedata = reCollection.filter(recipe => recipe.name !== name);
        setReCollection(deletedata);
    }




    function addToList() {
        if (!nrecipe || !cuisine || !preparation || !difficulty) {
            alert("Please fill in all fields.");
            return; // Stop the function if fields are missing
        }
        setReCollection(e => [...e, { name: nrecipe, type: cuisine, time: preparation, difficulty: difficulty }]);
        setNRecipe("");
        setCusine("");
        setPreparation("");
        setDifficulty("");
    }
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
    return (
        // Instale bootstrap puse un color pero trata de ver mas para darle estilo rapido
        <>
            <Header onSearchUpdate={handleSearchTermChange} />
            <div className="container2">
                <div></div>
                <form className='row g-3' action="#">
                    <div className="row-md-2">
                        <label className="" htmlFor="recipe">Recipe name</label>
                        <input onChange={handleRecipeName} value={nrecipe} type="text" className='form-control' name="" id="recipe" />
                    </div>
                    <div className="row-md-2">
                        <label htmlFor="cuisine">Cuisine type</label>
                        <input onChange={handleCuisineType} value={cuisine} type="text" className='form-control' id="cuisine" />
                    </div>
                    <div className="row-md-2">
                        <label htmlFor="preparation">Preparation time</label>
                        <input onChange={handlePreparationTime} value={preparation} type="text" className='form-control' id="preparation" />
                    </div>
                    <div className="row-md-2">
                        <label htmlFor="difficulty">Difficulty level</label>
                        <select onChange={handleDifficultyLevel} value={difficulty} name="" id="difficulty" className='form-control'>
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

            <div className='slider-wide'>
                <label  className='slide-container' >
                    <input onClick={filterthelist} type="checkbox" id='slider' />
                    <div className='first-radio'>
                        <div className='radio-circle' ></div>
                        {/* <div className='second-radio' ></div> */}
                    </div>

                </label>
            </div>
            <div className="filter">
                <select onChange={handleFilteredData} name="" id="filtered" className='selectfilder'>
                    <option value="" style={{ color: 'black' }}>Filter by difficulty</option>
                    <option value="Easy" style={{ color: 'green' }}>🟢 Easy</option>
                    <option value="Medium" style={{ color: 'orange' }}>🟡 Medium</option>
                    <option value="Hard" style={{ color: 'red' }}>🔴 Hard</option>
                    <option value="Expert" style={{ color: 'purple' }}>🔥 Expert</option>
                </select>

            </div>
            {/* <p className="filter"><img width={15} height={15} src="./public/downarrow.svg" alt="" />  Filter by difficulty</p> */}
            <Footer data={displayedData} onUpdateRecipe={updateRecipe} onDeleteFromCollection={handleDeleteFromCollection} onFavorite={toggleFavoriteStatus} />
        </>

    );
}
export default Management;