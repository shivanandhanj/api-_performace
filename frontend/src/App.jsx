import React, { useEffect, useState } from 'react';
import Dashboard from './components/Dashboard.jsx';
import { getAccountDetails, getLoanStatus, getUserTransactions } from './api.js';


// Replace with real IDs from your MongoDB after seeding.
const DEMO = {
userId: '', // e.g. "66d9b..."
accountId: '', // e.g. "66d9c..."
loanId: '' // e.g. "66d9d..."
};


export default function App() {
const [account, setAccount] = useState(null);
const [loan, setLoan] = useState(null);
const [txns, setTxns] = useState([]);
const [error, setError] = useState('');


useEffect(() => {
async function run() {
setError('');
try {
// Intentionally sequential requests (slow)
if (DEMO.accountId) {
const acc = await getAccountDetails(DEMO.accountId);
setAccount(acc);
}
if (DEMO.loanId) {
const loanStatus = await getLoanStatus(DEMO.loanId);
setLoan(loanStatus);
}
if (DEMO.userId) {
const allTx = await getUserTransactions(DEMO.userId);
setTxns(allTx);
}
} catch (e) {
setError(e.message || 'Something went wrong');
}
}
run();
}, []);


return (
<div>
{error && (
<div style={{ background: '#fee', color: '#900', padding: 12 }}>Error: {error}</div>
)}
<Dashboard account={account} loanStatus={loan} transactions={txns} />


<div style={{ padding: 24, opacity: 0.7 }}>
<p>
<strong>Note:</strong> This is the intentionally slow version. It fetches huge datasets,
recomputes balances each time, and makes sequential API calls.
</p>
<p>
After testing, we’ll optimize with caching, bulk endpoints, and parallel requests.
</p>
</div>
</div>
);
}