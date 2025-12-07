const A_smallest = [24, 53, 78, 91, 12];
let smallestNumber = A_smallest[0];

for (let i = 1; i < A_smallest.length; i++) {
    if (A_smallest[i] < smallestNumber) {
        smallestNumber = A_smallest[i];
    }
}

console.log("Array items: " + A_smallest.join(","));
console.log("The smallest number is " + smallestNumber);
