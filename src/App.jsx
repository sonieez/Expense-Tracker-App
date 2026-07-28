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
      <div className="app__shell">
        <header className="app__header">
          <div className="app__brand">
            <span className="app__brand-mark">₼</span>
            <div>
              <p className="app__eyebrow">Personal Finance</p>
              <h1 className="app__title">My Account</h1>
            </div>
          </div>
          <form className='search' onSubmit={(e)=> e.preventDefault()}>
            <input className="search__input" onChange={(e)=> setSearchInput(e.target.value)} value={searchInput} placeholder='Search transaction...'/>
            <button className="search__btn">Search</button>
          </form>
        </header>

        <div className='dashboard'>
          <BalanceCard transactions={transactions}/>
        </div>

        <TransactionList transactions={displayedTransactions} setTransactions={setTransactions}/>
      </div>
    </div>
  )
}

export default App
