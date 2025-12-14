
import Joke from './components/Joke.vue'
import addNewJoke from './components/addNewJoke.vue'
import editJoke from './components/editJoke.vue'

export default [
    {path:'/', component:Joke},
    {path:'/add', component:addNewJoke},
    {path:'/edit/:id', component: editJoke},
]