import personService from '../services/persons'

const Persons = ({ searchedShow, person, setPerson, setSuccessMessage }) => {
    // console.log(person)

    const removeItem = (id) => {
        const people = person.find(p => p.id === id);

        if (window.confirm(`Delete ${people.name}`)) {
            personService
                .remove(id)
                .then(response => {
                    setPerson(person.filter(p => p.id !== id))

                    setSuccessMessage(`${people.name} Deleted`)
                    setTimeout(() => {
                        setSuccessMessage(null)
                    }, 5000);
                })
        }
    }

    return (
        <div>
            {Array.isArray(searchedShow) && searchedShow.map(p =>
                <p key={p.id}>{p.name} {p.number}

                    <button onClick={() => removeItem(p.id)}>delete</button>

                </p>

            )}
        </div>
    )
}

export default Persons