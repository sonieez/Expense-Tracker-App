import { useState } from "react";

function BalanceCard({transactions}){
  const [balance, setBalance] = useState(0);
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

  return(
    <div>
      Current balance: {balance}<br/>
      Income: {income}<br/>
      Expense: {expense}
    </div>
  )
}
export default BalanceCard