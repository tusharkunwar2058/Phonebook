const Filter = ({ search, handleSearch }) => {
    // main logic for checking if something in the searchbar exist with not caring about case
    //  and also to check if the items includes those leters
    return (
        <div>
            filter shown with<input value={search} onChange={handleSearch} />
        </div>
    )
}

export default Filter