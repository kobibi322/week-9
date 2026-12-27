import {question, keyInSelect} from 'readline-sync'

export const users = [];
let ids = idMaker();

function idMaker (){
    let customerIdCount = Math.max(...users.map(u=> u.id), 0);
    return () => ++customerIdCount;
}

export function createCustomer(){
    const newCostumer = {
        id: ids(),
        fullName: getName(),
        accountType: setAccountType(),
        balance: getAmount(),
        isActive: true
        }
    console.log("Customer created successfully");
    return newCostumer;
}

export function getName() {
  let fullName = question('What is your name? ').trim();
  while (!fullName){
    console.log("Full name cannot be empty!");
    fullName = question('What is your name? ').trim();
}
  return fullName;
}

export function setAccountType(){
    const accountTypes = ["Regular", "Premium", "Student"];
    let accountType = question('What account type do you want? [Regular, Premium, Student] -> ').trim().toLowerCase();
    accountType = accountTypes.filter((type) => accountType === type.slice(0,accountType.length).toLowerCase())[0];
    while (!accountType){
        console.log('Must be Regular, Premium or Student!');
        accountType = question('What account type do you want? [Regular, Premium, Student] -> ').trim().toLowerCase();
        accountType = accountTypes.filter((type) => accountType === type.slice(0,accountType.length).toLowerCase())[0];
}
    return accountType;
}

export function getAmount (){
    let amount = question('Enter amount -> ').trim();
    while (!(Number(amount) >= 0)){
        console.log("Must be a positive number!");
        amount = question('Enter amount -> ').trim();
    }
    return Number(amount);
}

export function getCustomerId(){
    if (users.length === 0) { console.log("No customers yet."); return null; }
    let customerId = Number(question('Customer ID -> ').trim());
    while (!(users.find((user) => user.id === customerId))){
        console.log("Customer not found");
        customerId = Number(question('Customer ID -> ').trim());
    }
    return customerId;
}

export function searchCustomer(){
    if (users.length === 0) { console.log("No customers yet."); return null; }
    const functions = [getCustomerId, getName];
    const index = keyInSelect(["By ID", "By name"], 'Your choice -> ', { cancel: false });
    if (index === -1) return null;
    const result = functions[index]();
    const user = users.find((user) => index === 0 ? user.id === result : user.fullName.toLowerCase() === result.toLowerCase());
    return user ||  null;
}

export function showCustomers(){
    if (users.length === 0) { console.log("No customers yet."); return null; }
    const lines = users.map((user) =>`ID: ${user.id} | Name: ${user.fullName} | Account Type: ${user.accountType} | Balance: ${user.balance} | Status: ${user.isActive ? "Active" : "Closed"}`);
  console.log("\n================================= Customers =================================");
  console.log(lines.join("\n"));
  return null;

}

export function deposit(){
    if (users.length === 0) { console.log("No customers yet."); return null; }
    const user = getCustomer();
    if (!user.isActive){console.log(`Account closed, cannot make actions in this account!`); return null;}
    const amount = getAmount();
    amount > 0 ? (user.balance += amount, console.log(`Deposit completed successfully`)): console.log(`Amount must be positive!`);
}

export function withdraw(){
    if (users.length === 0) { console.log("No customers yet."); return null; }
    const user = getCustomer();
    if (!user.isActive){console.log(`Account closed, cannot make actions in this account!`); return null;}
    const amount = getAmount();
    user.balance >= amount ? (user.balance -= amount, console.log(`Withdraw completed successfully`)): console.log(`Withdraw failed: insufficient balance`);
}

function getCustomer(){
    if (users.length === 0) { console.log("No customers yet."); return null; }
    const customerId = getCustomerId();
    const user = users.find((user) => user.id === customerId);
    return user;
}

export function closeAccount(){
    if (users.length === 0) { console.log("No customers yet."); return null; }
    const user = getCustomer();
    user.isActive ? (user.isActive = false, console.log("Account closed successfully")) : console.log(`Account already closed!`);
}

export function transferMoney(){
    if (users.length === 0) { console.log("No customers yet."); return null; }
    console.log("Sender details:");
    const sender = getCustomer();
    if (!sender.isActive){console.log(`Account closed, cannot make actions in this account!`); return null;}
    console.log("Recipient details:");
    const recipient = getCustomer();
    if (!recipient.isActive){console.log(`Account closed, cannot make actions in this account!`); return null;}
    const amount = getAmount();
    sender.balance >= amount ? (sender.balance -= amount, recipient.balance += amount, console.log(`Transfer completed successfully`)): console.log(`Withdraw failed: insufficient balance`);
}

function totalMoney(){
    return users.reduce((acc, user) => acc += user.balance, 0);
}

export function showStatistics(){
    if (users.length === 0) { console.log("No customers yet."); return null; }
    console.log(`
===== Statistics =====
Total Customers: ${users.length}
Active Accounts: ${users.filter((user) => user.isActive).length}
Total Money: ${totalMoney()}
Average Balance: ${totalMoney()/users.length}
Highest Balance: ${users.reduce((acc, user) => acc < user.balance ? acc = user.balance : acc, 0)}`);
}
