let numbers = [1, 2, 3, 4, 5];

for(let i = 0; i < numbers.length; i++){
    console.log(numbers[i]);
}

let countDown = 5;
while(countDown > 0){
    console.log(countDown);
    countDown--
}

for(let i = 0; i < numbers.length; i++){
    if (numbers[i] % 2 === 0) {
        console.log(`Even numbers : ${numbers[i]}`);  
    }
}

let totalSum = 0;

for(let i = 0; i < numbers.length; i++){
    totalSum = totalSum + numbers[i];
}

console.log(`Sum of all numbers in array : ${totalSum}`);