let nums = [10, 3, 7, 20, 13, 2];
let square=nums.map(n=>n*n);
console.log("Square of numbers:",square)
let prime=nums.filter(n=>{
    if (n==1) return false;
   for(let i=2;i<=Math.sqrt(n);i++){
    if(n%i==0) return false
   }
   return n
})
console.log(prime)
let sum=nums.reduce((acc,num)=>acc+num,0);
console.log(sum)
let desc=nums.sort((a,b)=>b-a);
console.log(desc)