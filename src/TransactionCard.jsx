
function TransactionCard({tr, onDelete}){
  return(
    <div className={`transaction transaction--${tr.type}`}>
      <span className="transaction__stripe"></span>
      <div className="transaction__info">
        <p className="transaction-name">{tr.name}</p>
        <p className="transaction-date">{tr.date}</p>
      </div>
      <p className="transaction-type">{tr.type === 'income' ? 'Income' : 'Expense'}</p>
      <p className="transaction-amount">{tr.type==='income' ? '+' : '-'}{tr.amount} AZN</p>
      <button className="transaction__delete" onClick={()=>onDelete(tr.id)} aria-label="Delete">✕</button>
    </div>
  )
}
export default TransactionCard