/*1. Declare a variable called age & assign to it your age. Show
your age in an alert box*/

// var age = 17;
// alert("I am " + age + " years old");

/*2. Declare & initialize a variable to keep track of how many
times a visitor has visited a web page. Show his/her
number of visits on your web page. For example: “You
have visited this site N times”.*/

var count = localStorage.getItem("visits");
if (count == null){
      ++count;
}
else{
    count = Number(count);
    ++count;
}
localStorage.setItem("visits", count);
document.write("You have visited this site " + count + " times");
console.log(count);

/*3. Declare a variable called birthYear & assign to it your
birth year. Show the following message in your browser:*/