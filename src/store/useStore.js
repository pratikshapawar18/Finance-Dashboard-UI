import {create} from "zustand"
import {mockTransactions} from "../data/mockdata.js"

export const useStore=create((set)=>({

transactions:mockTransactions,

role:"viewer",

search:"",

setRole:(role)=>set({role}),

setSearch:(search)=>set({search}),

addTransaction:(txn)=>

set((state)=>({

transactions:[
...state.transactions,
txn
]

})),

deleteTransaction:(id)=>

set((state)=>({

transactions:

state.transactions.filter(
t=>t.id!==id
)

}))

}))