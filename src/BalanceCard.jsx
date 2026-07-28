import { useEffect, useState } from "react";

function BalanceCard({transactions}){
  const [balance, setBalance] = useState(0);
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

  useEffect(() => {
    setIncome(
      transactions.reduce((total, tr) => {
        return tr.type==='income' ? (total+Number(tr.amount)) : total
    }, 0))
    setExpense(
      transactions.reduce((total, tr) => {
        return tr.type==='expense' ? (total+Number(tr.amount)) : total
    }, 0))
  }, [transactions]);
  
  useEffect(()=>{
    setBalance(income-expense);
  }, [income, expense]);

  return(
    <div className="balance-card">
      <div className="balance-card__main">
        <span className="balance-card__label">Current Balance</span>
        <span className={`balance-card__amount ${balance>=0 ? 'is-positive' : 'is-negative'}`}>
          {balance.toFixed(2)} <small>AZN</small>
        </span>
      </div>
      <div className="balance-card__stats">
        <div className="stat stat--income">
          <span className="stat__icon">↑</span>
          <div className="stat__text">
            <span className="stat__label">Income</span>
            <span className="stat__value">{income.toFixed(2)} AZN</span>
          </div>
        </div>
        <div className="stat stat--expense">
          <span className="stat__icon">↓</span>
          <div className="stat__text">
            <span className="stat__label">Expense</span>
            <span className="stat__value">{expense.toFixed(2)} AZN</span>
          </div>
        </div>
      </div>
    </div>
  )
}
export default BalanceCard