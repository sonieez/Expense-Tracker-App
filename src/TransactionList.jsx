import { useEffect, useState } from "react"
import TransactionCard from './TransactionCard.jsx'

function TransactionList() {
  const [transactions, setTransactions] = useState(
    JSON.parse(localStorage.getItem('transactions')) || []
  );
  const [isAdding, setIsAdding] = useState(false);
  const [titleInput, setTitleInput] = useState('');
  const [typeInput, setTypeInput] = useState('');
  const [amountInput, setAmountInput] = useState('');
  const [dateInput, setDateInput] = useState('');

  useEffect(()=>{
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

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
  

  return(
    <div className="transactions">
      <h2>Transactions</h2>
      {transactions.length>0 ? 
      (transactions.map((transaction) => 
      <TransactionCard tr={transaction} key={transaction.id} onDelete={deleteTransaction}/>))
      : 
      <p>There is no transaction yet...</p>
      }
      {isAdding ? 
        <form onSubmit={handleSubmit}>
          <input
            onChange={(e)=> setTitleInput(e.target.value)}
            placeholder="Title" 
            required
          />
          <select onChange={(e)=> setTypeInput(e.target.value)} required>
            <option value=''>Type</option>
            <option value='expense'>Expense</option>
            <option value='income'>Income</option>
          </select>
          <input
            onChange={(e)=> setAmountInput(e.target.value)}
            placeholder="Amount" 
            required
          />
          <input
            onChange={(e)=> setDateInput(e.target.value)}
            type='date' 
            placeholder="Date" 
            required
          />
          <button>Add</button>
        </form>
        :
        <button onClick={addingTransaction}>Add new Transaction</button>
      }
      
    </div>
  )
}
export default TransactionList