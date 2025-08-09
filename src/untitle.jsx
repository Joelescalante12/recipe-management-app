

import React, { useState } from 'react'; // Import useState

// Assume the parent component passes down functions to update/delete the actual data
function Footer({ data, onUpdateRecipe, onDeleteRecipe }) {
    // State to track the index of the item being edited (-1 means none)
    const [editingIndex, setEditingIndex] = useState(-1);
    // State to hold the temporary values while editing
    const [editedRecipe, setEditedRecipe] = useState(null);

    // --- Handler Functions ---

    const handleModifyClick = (index, recipe) => {
        setEditingIndex(index);
        // Create a copy of the recipe to edit, so we don't modify the original data directly yet
        setEditedRecipe({ ...recipe });
    };

    const handleCancelClick = () => {
        setEditingIndex(-1); // Stop editing
        setEditedRecipe(null); // Clear temporary data
    };

    const handleSaveClick = (index) => {
        // Call the function passed from the parent to update the actual data
        if (onUpdateRecipe) {
            onUpdateRecipe(index, editedRecipe);
        }
        setEditingIndex(-1); // Stop editing
        setEditedRecipe(null); // Clear temporary data
    };

    const handleDeleteClick = (index) => {
         // Call the function passed from the parent to delete the actual data
        if (onDeleteRecipe) {
            onDeleteRecipe(index);
        }
         // If the deleted item was being edited, cancel editing mode
        if (index === editingIndex) {
            handleCancelClick();
        }
    }

    // Handles changes in any input field during editing
    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setEditedRecipe(prevRecipe => ({
            ...prevRecipe,
            [name]: value // Update the specific field (name, type, time, etc.)
        }));
    };

    // --- Render Logic ---

    return (
        <div className="footer">
            <ol>
                {data.map((recipe, index) => (
                    <li key={index} className={`recipe-list-item recipe-list-item-${index}`}>
                        {editingIndex === index ? (
                            // --- EDITING VIEW ---
                            <> {/* Use Fragment to group elements */}
                                <div className="edit-inputs"> {/* Optional: wrap inputs for styling */}
                                    <span>Name: <input
                                        type="text"
                                        name="name" // 'name' attribute matches the key in editedRecipe state
                                        value={editedRecipe.name}
                                        onChange={handleInputChange}
                                    /></span>
                                    <span>Type: <input
                                        type="text"
                                        name="type"
                                        value={editedRecipe.type}
                                        onChange={handleInputChange}
                                    /></span>
                                    <span>Time: <input
                                        type="text" // Consider type="number" if appropriate
                                        name="time"
                                        value={editedRecipe.time}
                                        onChange={handleInputChange}
                                    /></span>
                                    <span>Difficulty: <input
                                        type="text" // Consider type="number" or "range"
                                        name="difficulty"
                                        value={editedRecipe.difficulty}
                                        onChange={handleInputChange}
                                    /></span>
                                </div>
                                <button onClick={() => handleSaveClick(index)} className="save">Save</button>
                                <button onClick={handleCancelClick} className="cancel">Cancel</button>
                            </>
                        ) : (
                            // --- DISPLAY VIEW ---
                            <> {/* Use Fragment to group elements */}
                                <span>
                                    {/* Add spans/u tags with CSS for pointer if desired */}
                                    Name: <span className="editable-field">{recipe.name}</span> |
                                    Type: <span className="editable-field">{recipe.type}</span> |
                                    Preparation time: <span className="editable-field">{recipe.time}</span> |
                                    Dificulty level: <span className="editable-field">{recipe.difficulty}</span>
                                </span>
                                <button onClick={() => handleModifyClick(index, recipe)} className="modify">Modify</button>
                                <button onClick={() => handleDeleteClick(index)} className="delete">Delete</button>
                            </>
                        )}
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default Footer;

/* --- Add this CSS (e.g., in your App.css or a dedicated Footer.css) --- */
/*
.editable-field {
  text-decoration: underline;
  cursor: pointer;
  margin: 0 3px; // Add some spacing
}

.recipe-list-item .edit-inputs span {
    display: block; // Or inline-block for better spacing control
    margin-bottom: 5px;
}

.recipe-list-item .edit-inputs input {
    margin-left: 5px;
}

Add styles for save/cancel buttons if needed
.save, .cancel {
    margin-left: 5px;
}
*/
