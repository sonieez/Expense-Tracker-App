import { useState, useEffect } from 'react'
import './App.css'
import TransactionList from './TransactionList.jsx';
import BalanceCard from './BalanceCard.jsx';

function App() {
  const [transactions, setTransactions] = useState(
    JSON.parse(localStorage.getItem('transactions')) || []
  );
  useEffect(()=>{
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  return(
    <div className='app'>
      <div className='dashboard'>
        <BalanceCard transactions={transactions}/>
      </div>
      <TransactionList transactions={transactions} setTransactions={setTransactions}/>
    </div>
  )
}

export default App
