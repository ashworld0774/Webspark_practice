// //getElementById-->
// let title = document.getElementById('title');
// console.log(title);
// console.dir(title);

// //getElementByClassName
// let jay = document.getElementsByClassName('jay');
// console.log(jay);

// //
// let allItems = document.querySelectorAll('.item');
// console.log(allItems);

// //
// document.getElementById("heading").innerText = "Hello World";

// //change style
// let p = document.getElementById('Piyush');
// p.style.color = "red";
// p.style.background = "yellow";
// p.style.fontSize = "30px";
// p.style.justifyContent = "center";
// p.style.textAlign = "center";



// // //getAttribute(name)
// let hrefVal = document.getElementById('link').getAttribute('href');
// console.log(hrefVal);

// document.getElementById("pic").setAttribute("src", "https://www.w3schools.com/howto/img_avatar.png");
 
// let image = document.getElementById("image");
// image.setAttribute('width', "200px");
// image.setAttribute('height', "200px");


// let li = document.createElement("li");
// li.textContent = "hello";
// document.getElementById("li").removeChild(li);

// let arr21 = [12, 21, 20, 13]
// console.log(arr21,length);



let scores = [70,85,90,60]
scores.forEach(function(scores)
{
    console.log(scores+5);
});


let numbers = [1,2,3,2,4,2,5]
let cnt = 0 ;
for (i of numbers) {
    if(i===2){
        cnt++
    }
}
console.log(cnt);