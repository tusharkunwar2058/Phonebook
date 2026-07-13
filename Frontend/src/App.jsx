import { useEffect, useState } from "react"
import './style.css'
import Persons from "./components/Persons"
import Filter from "./components/Filter"
import PersonForm from "./components/PersonForm"
import axios from "axios"
import personService from './services/persons'
import Notification from "./components/Notification"

const App = () => {

  const [person, setPerson] = useState([])

  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  
  const [search, setSearch] = useState('')

  // to show the successMessage of being success or not
  const [successMessage, setSuccessMessage] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  const searchedShow = search ? person.filter(p => p.name.toLowerCase().includes(search.toLowerCase())) : person

  const handleSearch = (event) => {
    setSearch(event.target.value)
  }

  useEffect(() => {

    personService
      .getAll()
      .then(response => {
        setPerson(Array.isArray(response.data) ? response.data : [])
      })

  }, [])

return (
  <div>
    <h2>Phonebook</h2>
    <Notification successMessage={successMessage} errorMessage = {errorMessage}/>

    <Filter search={search} handleSearch={handleSearch} />

    <h2>add a new</h2>
    <PersonForm
      person={person} newName={newName} newNumber={newNumber} setPerson={setPerson}
      setNewName={setNewName} setNewNumber={setNewNumber} successMessage={successMessage}
      setSuccessMessage={setSuccessMessage} errorMessage={errorMessage}
       setErrorMessage={setErrorMessage}
    />

    <h3>Numbers</h3>
    <Persons
     searchedShow={searchedShow} person={person} setPerson = {setPerson}
      setSuccessMessage={setSuccessMessage} setErrorMessage = {setErrorMessage}/>

  </div>
)
}

export default App