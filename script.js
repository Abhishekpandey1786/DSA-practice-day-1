// Ek array lo aur uske saare elements print karo

let arr = [10, 20, 30, 40];
for (i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
// User se input lo aur check karo ki element array me hai ya nahi
let data = [10, 20, 50, 45, 50, 60, 70, 80, 90, 100];

function element() {
  let el = Number(document.getElementById("num").value);
  for (i = 0; i < data.length; i++) {
    if (data[i] === el) {
      alert("element is here");
      return;
    }
  }
  alert("element is not here");
}
// Array ka sabse bada number find karo
let data1 = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
let max = data1[0];
for (i = 0; i < data1.length; i++) {
  if (data1[i] > max) {
    max = data1[i];
  }
}
console.log(max);

// Array ka sabse chhota number find karo
let data2 = [50000, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
let max1 = data2[0];
for (i = 0; i < data2.length; i++) {
  if (data2[i] > max1) {
    max1 = data2[i];
  }
}
console.log(max1);

// Sare elements ka sum nikaalo
let arr1 = [10, 20, 30, 40, 50];
let sum = 0;
for (i = 0; i < arr1.length; i++) {
  sum = sum + arr1[i];
}
console.log(sum);

// Array ko manually reverse karo
let arr3 = [10, 20, 30, 40, 50];
for (let i = arr3.length - 1; i >= 0; i--) {
  console.log(arr3[i]);
}
// Array ko manually reverse karo
let arr4 = [10, 20, 30, 40, 50];

let arr5 = arr4.reverse();
{
  console.log(arr5);
}

//  Ek array lo aur uske saare elements print karo

let arr7 = [10, 20, 30, 40];
for (i = 0; i < arr7.length; i++) {
  console.log(arr7[i]);
}

// User se input lo aur check karo ki element array me hai ya nahi

let data3 = [10, 20, 50, 45, 50, 60, 70, 80, 90, 100, 900000];
function element2() {
  let ele = Number(document.getElementById("num2").value);
  for (i = 0; i < data3.length; i++) {
    if (data3[i] === ele) {
      alert("element is here");
      return;
    }
  }
  alert("element is not here");
}

// Array ka sabse bada number find karo
let data4 = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
let max2 = data4[0];
for (let i = 0; i < data4.length; i++) {
  if (data4[i] > max2) {
    max2 = data4[i];
  }
}
console.log(max2);
// Array ka sabse chhota number find karo
let data5 = [50000, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
let min = data5[0];

for (let i = 0; i < data5.length; i++) {
  if (data5[i] < min) {
    min = data5[i];
  }
}
console.log(min);
// Sare elements ka sum nikaalo
let data7 = [10, 20, 30, 40, 50];
let sum2 = 0;
for (let i = 0; i < data7.length; i++) {
  sum2 = sum2 + data7[i];
}
console.log(sum2);

// Reverse Array (without built-in)
let arr9 = [10, 20, 30, 40, 50];
for (let i = arr9.length - 1; i >= 0; i--) {
  console.log(arr9[i]);
}

let arr10 = [10, 20, 30, 40, 50];
let arr11 = arr10.reverse();
{
  console.log(arr11);
}
// Count Even

let arr12 = [10, 21, 30, 41, 50];
let even = 0;
for (let i = 0; i < arr12.length; i++) {
  if (arr12[i] % 2 === 0) {
    even++;
  }
}
console.log(even);

// Count Odd
let arr13 = [10, 21, 30, 41, 50];
let odd = 0;
for (let i = 0; i < arr13.length; i++) {
  if (arr13[i] % 2 !== 0) {
    odd++;
    console.log(arr13[i]);
  }
}
console.log(odd);

// Find Duplicate Elements
let arr14 = [10, 20, 30, 40, 50, 10, 20, 50];
for (let i = 0; i < arr14.length; i++)
  for (let j = i + 1; j < arr14.length; j++) {
    if (arr14[i] === arr14[j]) {
      console.log(arr14[i]);
    }
  }

let arr15 = [10, 20, 30, 40, 50, 10, 20, 50];
for (let i = 0; i < arr15.length; i++) {
  for (let j = i + 1; j < arr15.length; j++) {
    if (arr15[i] === arr15[j]) {
      console.log(arr15[i]);
    }
  }
}
// Remove Duplicates--Duplicate hata ke new array banao
let arr16 = [10, 20, 30, 40, 50, 10, 20, 50];
let newArr = [];
for (let i = 0; i < arr16.length; i++) {
  if (newArr.indexOf(arr16[i]) === -1) {
    newArr.push(arr16[i]);
  }
}
console.log(newArr);

let arr17 = [10, 20, 30, 40, 50, 10, 20, 50];
let newarr1 = [];
for (let i = 0; i < arr17.length; i++) {
  if (newarr1.indexOf(arr17[i] === -1)) {
    newarr1.push(arr17[i]);
  }
}
console.log(newarr1);

let arr18 = [10, 20, 30, 40, 50, 10, 20, 50];
let newarr2 = [];
for (let i = 0; i < arr18.length; i++) {
  if (newarr2.indexOf(arr18[i]) === -1) {
    newarr2.push(arr18[i]);
  }
}
console.log(newarr2);
// 10. Second Largest Element--Array ka second largest number find karo

let arr19 = [10, 20, 30, 40, 50];
let max3 = arr19[0];
let secondMax = arr19[0];
for (let i = 0; i < arr19.length; i++) {
  if (arr19[i] > max3) {
    secondMax = max3;
    max3 = arr19[i];
  }
  // else if(arr19[i]>secondMax && arr19[i]!==max3){
  //     secondMax= arr19[i]
  // }
}
console.log(secondMax);

let arr20 = [10, 20, 30, 40, 50];
let max4 = arr20[0];
let secondmax1 = arr20[0];
for (i = 0; i < arr20.length; i++) {
  if (arr20[i] > max4) {
    secondmax1 = max4;
    max4 = arr20[i];
  }
}
console.log(secondmax1);

let arr21 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let max5 = arr21[0];
let secondmax2 = arr21[0];
for (let i = 0; i < arr21.length; i++) {
  if (arr21[i] > max5) {
    secondmax2 = max5;
    max5 = arr21[i];
  }
}
console.log(secondmax2);
let arr25 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let min5 = arr25[0];
let secondmin = arr25[0];
for (let i = 0; i < arr25.length; i++) {
  if (arr25[i] < min5) {
    secondmin = min5;
    min5 = arr25[i];
  }
}
console.log(secondmin);

// 11. Linear Search----Kisi element ko search karo (loop se)

let arr22 = [10, 20, 30, 40, 50];
let target = 30;
for (let i = 0; i < arr22.length; i++) {
  if (arr22[i] === target) {
    console.log("element is found at index " );
    break;
  }
}

let arr23 = [10, 20, 30, 40, 50];

function element3() {
  let target2 = Number(document.getElementById("ram").value);
  let found = false;
  for (let i = 0; i < arr23.length; i++) {
    if (arr23[i] === target2) {
      alert("ellement is here ");
      found = true;
      break;
    }
  }
  if (!found) {
    alert("element is not here");
  }
}

let arr28 = [12, 13, 14, 15, 16, 17, 18, 19, 20];
function raju() {
  let ramu = Number(document.getElementById("suresh").value);
  let found = false;
  for (let i = 0; i < arr28.length; i++) {
    if (arr28[i] === ramu) {
      alert("element is here");

      found = true;
      break;
    }
  }
  if(!found){
    alert("element is not here");
  }
}
// agr kisi element ko simple serch kerna ho to aise kerte hai 
let arr29 = [12, 13, 14, 15, 16, 17, 18, 19, 20];
let tagert=14;
for(let i = 0; i<arr29.length; i++){
    if(arr29[i]===tagert){
        console.log("element is here at index "+i);
        break;
    }
}

// Binary Search (Sorted Array)-----Fast search technique (important)

let arr30 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let target3 = 70;
let left = 0;
let right = arr30.length - 1;
while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr30[mid] === target3) {
        console.log("element is found at index " + mid);
        break;
    }
    else if (arr30[mid] < target3) {
        left = mid + 1;
    }
    else {
        right = mid - 1;
    }
}

let arr31= [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
 let target4=50;
 let left1=0;
 let right1= arr31.length-1;
 while(left1<=right1){
    let mid1= Math.floor((left1+right1)/2);
    if (arr31[mid1] === target4)
    {
        console.log("element is found at index."+mid1);
        break;
    }
    else if(arr31[mid1]<target4){
        left1= mid1+1;
    }
    else{
        right1= mid1-1;
    }

 }

//  Binary Search (Sorted Array)----Fast search technique (important)

let arr32 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100,110,120,130,140,150,10,20,30];
function element5(){
    let leftt=0;
    let right= arr32.length-1;
    let target5= Number(document.getElementById("target5").value);
    while(leftt<=right){
        let mid2= Math.floor((leftt+right)/2);
        if(arr32[mid2]===target5){
            alert("element is found at index "+mid2);
            console.log("element is found at index "+mid2);
            break;
        }
        else if(arr32[mid2]<target5){
            leftt=mid2+1;
    }else{
        right= mid2-1;
    }
}
}

let arr33 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100,110, 120, 130, 140, 150,160,170,180,190,200,210,220,230,240,250,260,270,280,290,300];
function element6(){
    let leftt1=0;
    let right1= arr33.length-1;
    let target6= Number(document.getElementById("target6").value);
    while(leftt1<=right1){
        let mid2= Math.floor((leftt1+right1)/2);
        if(arr33[mid2]===target6){
            alert("element is found at index "+mid2);
            console.log("element is found at index "+mid2);
            break;
        }
     else if(arr33[mid2]<target6){
        leftt1=mid2+1;
    } else{
        right1=mid2-1;
    }
}
}


//  Binary Search (Sorted Array)----Fast search technique (important)
let arr34 =[10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
function element7(){
  let left2=[0];
  let right2= arr34.length-1;
  let found=false;
  let target7=Number(document.getElementById("target7").value);
  while(left2<=right2){
    let mid3= Math.floor((left2+right2)/2);
    if(arr34[mid3]===target7){
      alert("bhiya element hai "+mid3);
      console.log("bhiya element hai "+mid3);
      found=true;
      break;
    }
    else if (arr34[mid3]<target7){
      left2= mid3+1;
    }
      else {
      right2= mid3-1;
    }
  }
  if(!found){
    alert("bhiya element nahi hai");
    console.log("bhiya element nahi hai");
  }
}


//  Binary Search (Sorted Array)----Fast search technique (important)
let arr35=[10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
function element8(){
  let left3=0;
  let right3=arr35.length-1;
  let found=false;
  let tagert3= Number(document.getElementById("target8").value);
  while(left3<=right3){
    let mid4=Math.floor((left3+right3)/2);
    if(arr35[mid4]=== tagert3){
      alert("element is found at index "+mid4);
      console.log("element is found at index "+mid4);
      found=true;
      break;
    }
    else if(arr35[mid4]<target4){
    left3=mid4+1;
  } else{
    right3=mid4-1
  }
  }
  if(!found){
    alert("element is not here");
    console.log("element is not here");
  }
  
}
// ye jada accha sirf numbers pai he work kerta hai
//  string pai nahi work karta hai isliye string ko 
// sort karna padta hai binary search se pehle
let arr39 = ["mango","orange","banana","grape","pineapple","kiwi","strawberry","blueberry","watermelon","peach"];
let arr38 = arr39.sort();

function ramu(){
  let left = 0;
  let right = arr38.length - 1;
  let found = false;
  let target = document.getElementById("ram").value.toLowerCase();

  while(left <= right){
    let mid = Math.floor((left + right) / 2);
    console.log("Left:", left, "Mid:", mid, "Right:", right, "MidValue:", arr38[mid]);

    if(arr38[mid] === target){
      alert("Element is found at index " + mid);
      found = true;
      break;
    }
    else if(arr38[mid] < target){
      left = mid + 1;
    }
    else{
      right = mid - 1;
    }
  }

  if(!found){
    alert("Element is not here");
  }
}
// Insert Element at Position---Kisi index pe value insert karo
let arr36=[10, 20, 30, 40, 50];
let position=2;
let value=25;
arr36.splice(position,0,value);
console.log(arr36);

let arr37=[10, 20, 30, 40, 50];
function element9(){
  let pos= Number(document.getElementById("position").value);
  let val= Number(document.getElementById("value").value);
  arr37.splice(pos,0,val);
  console.log(arr37);
}


let arr40=["mango","orange","banana","grape","pineapple","kiwi","strawberry","blueberry","watermelon","peach"];
let postion1 = 3;
let value1= "papaya";
for(let i= arr40.length-1; i >= postion1; i--){
  arr40[i+1]=arr40[i];
}
arr40[ postion1 ]=value1;
console.log(arr40);


let arr41=["mango","orange","banana","grape","pineapple","kiwi","strawberry","blueberry","watermelon","peach"];
function element11(){
  let pos=Number(document.getElementById("pos1").value);
  let val= document.getElementById("target11").value;
  let found=false;
for(let i= arr41.length-1; i>=pos; i--){
  arr41[i+1]=arr41[i];
  found=true;
}
arr41[pos]=val;
console.log(arr41);
if(!found){
  alert("element is inserted at index "+pos);
}
}


let arr42=[10, 20, 30, 40, 50];
let pos1=3;
let val1=45;
for(let i=arr42.length-1; i>=pos1; i--){
  arr42[i+1]=arr42[i];
}
arr42[pos1]=val1;
console.log(arr42);



let arr43=[10, 20, 30, 40, 50 ,55];
function element12(){
  let pos2= Number(document.getElementById("pos2").value);
  let val2= Number(document.getElementById("target12").value);
   if(pos2 < 0 || pos2 > arr43.length){
    alert("Invalid position! Enter between 0 and " + arr43.length);
    return; 
  }
  for(let i =arr43.length-1;i>=pos2; i--){
    arr43[i+1]=arr43[i];
  }
  arr43[pos2]=val2;
  console.log(arr43);
}



let arr44=["mango","orange","banana","grape","pineapple","kiwi","strawberry","blueberry","watermelon","peach"];
function element13(){
  let pos = Number(document.getElementById("pos3").value);
  let val = document.getElementById("target13").value;
  if(pos< 0|| pos > arr44.length){
    alert("Invalid position! Enter between 0 and " + arr44.length);
    return;
  }
  for(let i =arr44.length-1; i>=pos;i--){
    arr44[i+1]=arr44[i];
  }
  arr44[pos]=val;
  console.log(arr44);
}

// 14. Delete Element from Array-----Kisi position se element remove karo

let arr45=[10, 20, 30, 40, 50];
let pos3=2;
for(let i=pos3; i<arr45.length-1; i++){
  arr45[i]=arr45[i+1];
}
arr45.pop();
console.log(arr45);


let arr46=[10, 20, 30, 40, 50];
function element14(){
  let pos4= Number(document.getElementById("pos4").value);
  if(pos4<0 || pos4 >= arr46.length){
    alert("Invalid position! Enter between 0 and " + (arr46.length - 1));
    return;
  }
  for(let i=pos4; i<arr46.length-1; i++){
    arr46[i]=arr46[i+1];
  }
  arr46.pop();
  console.log(arr46);
} 

let arr47= [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let index =2;
for(let i =index; i<arr47.length-1; i++){
  arr47[i]= arr47[i+1];
}
arr47.pop();
console.log(arr47);