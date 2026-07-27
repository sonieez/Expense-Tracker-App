
function TransactionCard({tr, onDelete}){
  return(
    <div className="transaction">
      <p className="transaction-name">{tr.name}</p>
      <p className="transaction-type">{tr.type}</p>
      <p className="transaction-amount">{tr.amount} AZN</p>
      <p className="transaction-date">{tr.date}</p>
      <button onClick={()=>onDelete(tr.id)}>Delete</button>
    </div>
  )
}
export default TransactionCard