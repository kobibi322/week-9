import {keyInSelect} from 'readline-sync'
import {createCustomer, showCustomers, deposit, withdraw, searchCustomer, closeAccount, transferMoney, showStatistics, users} from './logic.js'


function menu(){
    const functions = [createCustomer, showCustomers, deposit, withdraw, searchCustomer, closeAccount, transferMoney, showStatistics];
    const validChoices = ["Create customer", "Show customers", "Deposit", "Withdraw", "Search customer", "Close account", "Make transfer", "Show statistics"];
    console.log(`====Bank Account Manager====`);
    let index;
    while ((index = keyInSelect(validChoices, 'Your choice -> ', { cancel: 'Exit' })) !== -1){
    let result = functions[index]();
    if (result && typeof result === 'object' && !users.includes(result)) {
    users.push(result);
    } else if (result) {
    console.log(result);
    }
    }
    }

menu()