let input= document.getElementById("text1");
let button = document.getElementById("btn");
let qrImage = document.getElementById("qrimage");
console.log(input.value);

button.addEventListener("click", ()=>{
    
if(input.value==""){
    alert("Please enter a value");
}
else{
    let encodedValue = encodeURIComponent(input.value);
    let imgsrc=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodedValue}`;
    qrImage.src=imgsrc;
    
    
}
});

