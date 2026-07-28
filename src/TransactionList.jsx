import { useEffect, useState } from "react"
import TransactionCard from './TransactionCard.jsx'

function TransactionList({transactions, setTransactions}) {
  const [isAdding, setIsAdding] = useState(false);
  const [titleInput, setTitleInput] = useState('');
  const [typeInput, setTypeInput] = useState('');
  const [amountInput, setAmountInput] = useState('');
  const [dateInput, setDateInput] = useState('');
  const [filter, setFilter] = useState('');


  function handleSubmit(e){
    e.preventDefault();
    setTransactions(tr => [...tr, {
      id: Date.now(),
      name: titleInput,
      type: typeInput,
      amount: Number(amountInput),
      date: dateInput
    }]);
    setTitleInput('');
    setTypeInput('');
    setAmountInput('');
    setDateInput('');
    setIsAdding(false);
  }
  function addingTransaction(){
    setIsAdding(true);
  }
  function deleteTransaction(id){
    setTransactions(tr => tr.filter(transaction => transaction.id !== id));
  }
  
  const filteredTransactions = transactions.filter((tr) => {
    return filter==='' ? true : tr.type===filter;
  })

  return(
    <div className="transactions">
      <div className="transactions__head">
        <h2>Transactions</h2>
        <select className="transactions__filter" onChange={(e) => setFilter(e.target.value)}>
          <option value=''>All</option>
          <option value='income'>Income</option>
          <option value='expense'>Expense</option>
        </select>
      </div>

      <div className="transactions__list">
        {filteredTransactions.length>0 ? 
        (filteredTransactions.map((transaction) => 
        <TransactionCard tr={transaction} key={transaction.id} onDelete={deleteTransaction}/>))
        : 
        <p className="transactions__empty">There are no transactions yet...</p>
        }
      </div>

      {isAdding ? 
        <form className="add-form" onSubmit={handleSubmit}>
          <input
            className="add-form__input"
            onChange={(e)=> setTitleInput(e.target.value)}
            placeholder="Title" 
            required
          />
          <select className="add-form__select" onChange={(e)=> setTypeInput(e.target.value)} required>
            <option value=''>Type</option>
            <option value='expense'>Expense</option>
            <option value='income'>Income</option>
          </select>
          <input
            className="add-form__input"
            onChange={(e)=> setAmountInput(e.target.value)}
            placeholder="Amount" 
            required
          />
          <input
            className="add-form__input add-form__input--date"
            onChange={(e)=> setDateInput(e.target.value)}
            type='date' 
            placeholder="Date" 
            required
          />
          <button className="add-form__submit">Add Transaction</button>
        </form>
        :
        <button className="add-btn" onClick={addingTransaction}>+ Add New Transaction</button>
      }
      
    </div>
  )
}
export default TransactionList