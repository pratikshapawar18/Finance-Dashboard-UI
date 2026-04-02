import SummaryCard from "../components/SummaryCard"
import TransactionTable from "../components/TransactionTable"
import RoleSwitcher from "../components/RoleSwitcher"
import {useStore} from "../store/useStore"

function Dashboard(){

const {transactions}=useStore()

const income=

transactions
.filter(t=>t.type==="income")
.reduce((a,b)=>a+b.amount,0)

const expense=

transactions
.filter(t=>t.type==="expense")
.reduce((a,b)=>a+b.amount,0)

const balance=income-expense

return(

<div className="dashboard">

<div className="header">

<h1>
Finance Dashboard
</h1>

<RoleSwitcher/>

</div>

<div className="card-grid">

<SummaryCard
title="Total Balance"
value={balance}
type="balance-title"
/>

<SummaryCard
title="Income"
value={income}
type="income-title"
/>

<SummaryCard
title="Expense"
value={expense}
type="expense-title"
/>

</div>

<TransactionTable/>

</div>

)

}

export default Dashboard