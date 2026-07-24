import { useState } from 'react'
import './App.css'
import TransactionList from './TransactionList.jsx';

function App() {
  const [balance, setBalance] = useState(0);
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  
  const transactions = JSON.parse(localStorage.getItem('transactions'));
  console.log(transactions)

  
  return(
    <div className='app'>
      <div className='dashboard'>
        Current balance: {balance}<br/>
        Income: {income}<br/>
        Expense: {expense}
      </div>
      <TransactionList/>
    </div>
  )
}

export default App
