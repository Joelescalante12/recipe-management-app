// Footer.jsx
import { useState } from "react";

// Receive the new onUpdateRecipe prop
function Footer({ data, onUpdateRecipe }) {

    const [IsEditing, setIsEditing] = useState(-1); // Index of item being edited, -1 if none
    const [name, setName] = useState(''); // Local state for the input field value

    // When Modify is clicked, set the editing index and pre-fill the input state
    const modifyButton = (index) => {
        setIsEditing(index);
        // Initialize the input field with the current recipe's name
        setName(data[index].name);
    }

    // When Accept is clicked, call the parent's update function
    const handleAcceptEdit = () => {
        if (IsEditing !== -1 && name.trim() !== '') { // Check if editing and name is not empty
            // Call the function passed down from Management
            onUpdateRecipe(IsEditing, name); // Pass index and the new name
            // Exit editing mode
            setIsEditing(-1);
            setName(''); // Clear the local input state
        } else if (name.trim() === '') {
            alert("Recipe name cannot be empty.");
        }
    }

    // When Cancel is clicked, just exit editing mode
    const handleCancelEdit = () => {
        setIsEditing(-1);
        setName(''); // Clear any changes made in the input
    }

    // Update local state as the user types in the input
    function handleInputChange(e) {
        setName(e.target.value); // Update the 'name' state
    }

    return (
        <div className="footer">
            <ol>
                {data.map((recipe, index) => {
                    // If the current index matches the one being edited
                    if (IsEditing === index) {
                        return (
                            <li key={index} className={`recipe-list-item recipe-list-item-${index}`}>
                                <span>
                                    Name: <input
                                            type="text"
                                            value={name} // Controlled input bound to local 'name' state
                                            onChange={handleInputChange}
                                            autoFocus // Optional: focus the input when it appears
                                          />
                                    &nbsp;type: {recipe.type} {/* Keep other details read-only for now */}
                                    Preparation time: {recipe.time}
                                    Dificulty level: {recipe.difficulty}
                                </span>
                                {/* Use the new handlers */}
                                <button onClick={handleAcceptEdit} className="accept">Accept</button>
                                <button onClick={handleCancelEdit} className="cancel">Cancel</button>
                            </li>
                        );
                    } else {
                        // Display mode
                        return (
                            <li key={index} className={`recipe-list-item recipe-list-item-${index}`}>
                                <span>Name: {recipe.name} type: {recipe.type} Preparation time: {recipe.time} Dificulty level: {recipe.difficulty}</span>
                                <button onClick={() => modifyButton(index)} className="modify">Modify</button>
                                <button className="delete">Delete</button> {/* Add delete functionality later */}
                            </li>
                        );
                    }
                })}
            </ol>
        </div>
    );
}
export default Footer;
