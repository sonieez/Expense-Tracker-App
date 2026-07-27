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
    <div>
      Current balance: {balance}<br/>
      Income: {income}<br/>
      Expense: {expense}
    </div>
  )
}
export default BalanceCard