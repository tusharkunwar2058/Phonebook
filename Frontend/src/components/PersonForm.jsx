import axios from "axios";
import personService from "../services/persons"

const PersonForm = ({ person, newName, newNumber, setNewName, setNewNumber,
  setPerson, successMessage, setSuccessMessage, errorMessage, setErrorMessage }) => {

  const addPerson = (event) => {
    event.preventDefault();

    // checking if the name already exist in the phonebook
    const exist = person.some(p => p.name === newName);
    const personObject = {
      name: newName,
      number: newNumber,
    }

    if (exist) {
      // alert(`${newName} already exist`)
      if (window.confirm(`${newName} is already added to phonebook, replace the old number with new number`)) {

        const people = person.find(p => p.name === newName)
        const changedPerson = { ...people, number: newNumber }

        personService
          .update(people.id, changedPerson)
          .then(response => {
            setPerson(person.map(p => p.id === people.id ? response.data : p))
            setNewName('')
            setNewNumber('')
            // alert(`Added ${personObject.name}`)
            setSuccessMessage(`${personObject.name}'s number updated`)
            setTimeout(() => {
              setSuccessMessage(null)
            }, 5000);

          })
          .catch(error => {
            setErrorMessage(`information of ${people.name} has been removed from server`)
            setTimeout(() => {
              setErrorMessage('')
            }, 5000);
          })
      }

    } else {

      // just some basic checking
      if (newNumber === "") {
        alert("must include phone number")
      } else if (isNaN(newNumber)) {
        alert("only numbers are allowed in the phone number")
      }
      else {

        personService

          .create(personObject)
          .then(response => {
            setPerson(person.concat(response.data))
            setNewName('')
            setNewNumber('')
            // console.log(personObject.name)
            setSuccessMessage(`Added ${personObject.name}`)
            setTimeout(() => {
              setSuccessMessage(null)
            }, 5000);

          })
      }

    }
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
    // console.log(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  return (
    <form onSubmit={addPerson}>
      <div>
        name: <input value={newName} onChange={handleNameChange} />
      </div>

      <div>
        number: <input value={newNumber} onChange={handleNumberChange} />
      </div>

      <button type="submit">add</button>
    </form>
  )
}

export default PersonForm