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

  const [searchInput, setSearchInput] = useState('');

  const displayedTransactions = 
    searchInput==='' ? transactions : transactions.filter((tr)=>{
    return tr.name.includes(searchInput)
  });


  return(
    <div className='app'>
      <form className='search' onSubmit={(e)=> e.preventDefault()}>
        <input onChange={(e)=> setSearchInput(e.target.value)} value={searchInput} placeholder='Search transaction...'/>
        <button>Search</button>
      </form>
      <div className='dashboard'>
        <BalanceCard transactions={transactions}/>
      </div>
      <TransactionList transactions={displayedTransactions} setTransactions={setTransactions}/>
    </div>
  )
}

export default App
