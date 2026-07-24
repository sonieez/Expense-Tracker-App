
function TransactionCard({tr}){
  return(
    <div className="transaction">
      <p className="transaction-name">{tr.name}</p>
      <p className="transaction-type">{tr.type}</p>
      <p className="transaction-amount">{tr.amount} AZN</p>
      <p className="transaction-date">{tr.date}</p>
    </div>
  )
}
export default TransactionCard