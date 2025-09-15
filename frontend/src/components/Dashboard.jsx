import React from 'react';


export default function Dashboard({ account, loanStatus, transactions }) {
return (
<div style={{ padding: 24, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Arial' }}>
<h1>Fintech Lab – Slow Dashboard</h1>


<section style={{ marginTop: 16 }}>
<h2>Account</h2>
{account?.account ? (
<div>
<div><strong>ID:</strong> {account.account._id}</div>
<div><strong>Type:</strong> {account.account.type}</div>
<div><strong>Balance:</strong> {account.account.balance}</div>
</div>
) : (
<div>No account loaded</div>
)}
</section>


<section style={{ marginTop: 16 }}>
<h2>Loan Status</h2>
{loanStatus ? (
<div>
<div><strong>Loan ID:</strong> {loanStatus.loanId}</div>
<div><strong>Outstanding:</strong> {loanStatus.outstanding?.toFixed?.(2)}</div>
<div><em>Recomputed from {loanStatus.recomputedFrom} transactions.</em></div>
</div>
) : (
<div>No loan loaded</div>
)}
</section>


<section style={{ marginTop: 16 }}>
<h2>Transactions (ALL, no pagination)</h2>
<div style={{ maxHeight: 400, overflow: 'auto', border: '1px solid #ddd' }}>
<table style={{ width: '100%', borderCollapse: 'collapse' }}>
<thead>
<tr>
<th style={{ textAlign: 'left', borderBottom: '1px solid #eee', padding: 8 }}>Date</th>
<th style={{ textAlign: 'left', borderBottom: '1px solid #eee', padding: 8 }}>Type</th>
<th style={{ textAlign: 'left', borderBottom: '1px solid #eee', padding: 8 }}>Category</th>
<th style={{ textAlign: 'right', borderBottom: '1px solid #eee', padding: 8 }}>Amount</th>
</tr>
</thead>
<tbody>
{transactions?.map((t) => (
<tr key={t._id}>
<td style={{ padding: 8 }}>{new Date(t.timestamp).toLocaleString()}</td>
<td style={{ padding: 8 }}>{t.type}</td>
<td style={{ padding: 8 }}>{t.category}</td>
<td style={{ padding: 8, textAlign: 'right' }}>{t.amount}</td>
</tr>
))}
</tbody>
</table>
</div>
</section>
</div>
);
}