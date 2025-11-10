import Ticketnum from "./Ticketnum"
export default function Ticket({ticket}){
    return(
        <div>
            {ticket.map((num , idx)=>(
                <Ticketnum num = {num}  key ={idx}/>
            ))}
        </div>
    )
}