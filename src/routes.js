
import Joke from './components/Joke.vue'
import addNewJoke from './components/addNewJoke.vue'
import editJoke from './components/editJoke.vue'

export default [
    {path:'/:page/:status', component:Joke},
    {path:'/:page/:status/add', component:addNewJoke},
    {path:'/:page/:status/edit/:id', component: editJoke},
]