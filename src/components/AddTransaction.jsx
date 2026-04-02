import {useState} from "react"
import {useStore} from "../store/useStore"

function AddTransaction(){

const {addTransaction}=useStore()

const [amount,setAmount]=useState("")
const [category,setCategory]=useState("")
const [type,setType]=useState("expense")

function submit(){

if(!amount || !category) return

addTransaction({

id:Date.now(),

date:new Date()
.toISOString()
.split("T")[0],

amount:Number(amount),

category,

type

})

setAmount("")
setCategory("")

}

return(

<div className="search-bar">

<input

value={amount}

onChange={(e)=>
setAmount(e.target.value)
}

placeholder="Amount"

className="input"
/>

<input

value={category}

onChange={(e)=>
setCategory(e.target.value)
}

placeholder="Category"

className="input"
/>

<select

onChange={(e)=>
setType(e.target.value)
}

className="input"
>

<option value="expense">
Expense
</option>

<option value="income">
Income
</option>

</select>

<button

onClick={submit}

className="btn btn-success"
>

Add

</button>

</div>

)

}

export default AddTransaction