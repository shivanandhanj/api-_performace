export async function getAccountDetails(accountId) {
const res = await fetch(`/accounts/${accountId}/details`);
if (!res.ok) throw new Error('Failed to fetch account details');
return res.json();
}


export async function getLoanStatus(loanId) {
const res = await fetch(`/loans/${loanId}/status`);
if (!res.ok) throw new Error('Failed to fetch loan status');
return res.json();
}


export async function getUserTransactions(userId) {
const res = await fetch(`/users/${userId}/transactions`);
if (!res.ok) throw new Error('Failed to fetch user transactions');
return res.json();
}