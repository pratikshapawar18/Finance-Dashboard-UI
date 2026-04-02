import {useStore} from "../store/useStore"
import AddTransaction from "./AddTransaction"

function TransactionTable(){

const {

transactions,
search,
setSearch,
role,
deleteTransaction

}=useStore()

const filtered=

transactions.filter(t=>

t.category
.toLowerCase()
.includes(search.toLowerCase())

)

return(

<div className="table-container">

{role==="admin" && (

<AddTransaction/>

)}

<div className="search-bar">

<input

placeholder="Search"

value={search}

onChange={(e)=>
setSearch(e.target.value)
}

className="input"
/>

</div>

<table>

<thead>

<tr>

<th>Date</th>
<th>Amount</th>
<th>Category</th>
<th>Type</th>

{role==="admin" && <th>Action</th>}

</tr>

</thead>

<tbody>

{filtered.map(t=>(

<tr key={t.id}>

<td>{t.date}</td>

<td>₹{t.amount}</td>

<td>{t.category}</td>

<td>{t.type}</td>

{role==="admin" && (

<td>

<button

onClick={()=>
deleteTransaction(t.id)
}

className="btn btn-danger"
>

Delete

</button>

</td>

)}

</tr>

))}

</tbody>

</table>

</div>

)

}

export default TransactionTable