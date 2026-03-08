const loans = {

100000:{deposit:12500,monthly:32500,months:3},

200000:{deposit:23000,monthly:35000,months:6},

300000:{deposit:30000,monthly:50000,months:6},

500000:{deposit:50000,monthly:50000,months:10},

1000000:{deposit:100000,monthly:83400,months:12},

2000000:{deposit:200000,monthly:125000,months:16},

5000000:{deposit:500000,monthly:312500,months:16}

};

const select = document.getElementById("loanAmount");
const details = document.getElementById("loanDetails");

select.addEventListener("change",function(){

let value = select.value;

if(loans[value]){

details.innerHTML = `
<h3>Loan Details</h3>
<p>Akiba: ${loans[value].deposit}</p>
<p>Marejesho kwa mwezi: ${loans[value].monthly}</p>
<p>Muda wa marejesho: ${loans[value].months} miezi</p>
`;

}

});


document.getElementById("loanForm").addEventListener("submit",function(e){

e.preventDefault();

let inputs = document.querySelectorAll("input");

let message = "MAOMBI YA MKOPO %0A";

message += "Kiasi cha Mkopo: "+select.value+"%0A";

inputs.forEach(input=>{
message += input.placeholder + ": " + input.value + "%0A";
});

let phone = "254103113917";

window.open("https://wa.me/"+phone+"?text="+message);

});