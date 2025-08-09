import { useState, useEffect } from 'react';

function Header({ onSearchUpdate }) {
    ///I want when i put something on input and the hit search i want to search for that item on the list  
    // then I want filter it show i can only show this list, the look will be only by the name ex: pizza, etc.
    //When i hit on search i want to filter the
    const [filter, setFilter] = useState();
    const [listfilter, setUnfilter] = useState([]);
    const [localSearchTerm, setLocalSearchTerm] = useState(""); // Local state for the input field

    const handleSearch = () => {
        // const filtered = data.filter(recipe => recipe.name.toLowerCase().includes(filter.toLowerCase()));
        // setUnfilter(filtered);
        onSearchUpdate(localSearchTerm);

    }

    function handleInputChange(e) {
        // setFilter(e.target.value);
        setLocalSearchTerm(e.target.value);

    }

    const handleSubmit = (event) => {
        event.preventDefault(); // ✅ Prevents the page from reloading
        // console.log('Form submitted! Name:', name);
        // // You can now send data using fetch, axios, etc.
         handleSearch();
    };
    return (<>
        <div className="header">
            <form onSubmit={handleSubmit} action="#">
                <input onKeyDown={handleSearch()} onChange={handleInputChange} type="text" name="" id="" />
                <button onClick={handleSearch}>Search</button>
            </form>
        </div>
        
    </>)
}
export default Header;