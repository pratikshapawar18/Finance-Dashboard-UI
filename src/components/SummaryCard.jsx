function SummaryCard({title,value,type}){

return(

<div className="card">

<p className={`card-title ${type}`}>
{title}
</p>

<h2 className="card-value">
₹{value}
</h2>


</div>

)

}

export default SummaryCard