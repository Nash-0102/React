
import './App.css'
import Product from './Product.jsx'
import Button from './Button.jsx'
import Form from './event.jsx'
import Counter from './state.jsx'
import LikeButton from './LikeButton.jsx'
import LudoBoard from './LudoBoard.jsx'
import ToDoList from './ToDoList.jsx'
import Lottery from './Lottery.jsx'
import Ticket from './Ticket.jsx'
import { sum } from './helper.js'
import Forms from './Form.jsx'
import CommentsForm from './CommentsForm.jsx'
import ShowComments from './ShowComments.jsx'

function App() {
  // let options = ["Durable" , "Light"]
  
  // let winCondition = (ticket) =>{
  //   return sum(ticket) === 15;
  // }
  
  return (
    <>
    {/* <Product title = "phone" features ={options} price={4000}/>
    <Button/>
    <Form/>
    <Counter/>
    <LikeButton/>
    <LudoBoard/>
    <ToDoList/>
    <Lottery n={3} winningsum={15}/>
    <Lottery n={3} winCondition={winCondition}/> */}
    {/* <Forms/> */}
    {/* <CommentsForm/> */}
    {/* <ShowComments/> */}
    <Counter/>
    
    </>
   
  )
}

export default App
