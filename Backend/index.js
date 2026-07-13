const express = require('express')
const app = express()
const path = require('path')

app.use(express.static('dist'))

const morgan = require('morgan')
const cors = require('cors')

app.use(express.json());
morgan.token('body', (req)=> JSON.stringify(req.body))
app.use(cors())

app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

// function that will generate a random id
const generateId = () => {
    const newId = persons.length > 0 ? Math.random() * 10000 : 0
    return newId
}

let persons = [
    {
        "id": 1,
        "name": "Arto Hellas",
        "number": "040-123456"
    },
    {
        "id": 2,
        "name": "Ada Lovelace",
        "number": "39-44-5323523"
    },
    {
        "id": 3,
        "name": "Dan Abramov",
        "number": "12-43-234345"
    },
    {
        "id": 4,
        "name": "Mary Poppendieck",
        "number": "39-23-6423122"
    }
]

// to display things on the homepage
app.get('/', (request, response) => {
    response.send("<h1>Namaste Bishwo</h1>")
})

// to display the hardcoded person 
app.get('/api/persons', (request, response) => {
    response.json(persons)
})

// to display the info
app.get('/info', (request, response) => {
    response.send(`phonebook has info for ${persons.length} people <br> ${Date()}`)
})

// to display the information for single id
app.get('/api/persons/:id', (request, response) => {
    const id = Number(request.params.id)
    // console.log(id);

    const person = persons.find((n) => n.id === id)

    if (person) {
        response.json(person)
    } else {
        response.status(404).end()
    }
})

// to delete the information for single id
app.delete('/api/persons/:id', (request, response) => {
    const id = Number(request.params.id)
    // console.log(id);

    persons = persons.filter((n) => n.id !== id)

    response.status(204).end();
    console.log(`successfully deleted with id ${id}`);

})

// to post new data
app.post('/api/persons', (request, response) => {
    const body = request.body

    if (!body.name || !body.number) {
        return response.status(400).json({
            error: "name or number is missing, check again or might be both"
        })
    }

    if (persons.map(p => p.name).includes(body.name)) {
        return response.status(400).json({
            "error" : "name must be unique"
        })
    }

    const newPerson = {
        id: generateId(),
        name: body.name,
        number: body.number
    }
    persons = persons.concat(newPerson);
    response.json(newPerson)
    // console.log(newPerson);    commenting this cuz it will be handled by the morgan

})

app.get(/.*/, (request, response)=> {
     response.sendFile(path.join(__dirname, 'dist', 'index.html'));
})

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`app is running on http://localhost:${PORT}`);
})