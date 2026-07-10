////////////// /////////////////////// Type Inference (Implicit Type)  // infer means guess krna 

// let x = "5"; // x ki type nhi likhi lkn TypeScript khud smj jta hai ke x "string" h,
//              // kynke aapne usse string value assign ki hai. Isse type inference khte hai  
            
// let age = 25; // TypeScript smj gya ye "number" hai
// let isMarried = false; // TypeScript samajh gaya ye boolean hai

// age = "twenty five"; // Error! Kyunke age number set ho chuka hai

///////////// Type Annotation (Explicit Type)
 
// x number ki type khud lekhe. Isse explicit kehte hain kynke ap manually type likh rahe hain.

// let city: string = "karachi";
// let isOnline: boolean = true;
// let temperature: number = 20.6;

//////////// /////////////////// Type Aliases

// /// type always wriiten in (PascalCase) means capital 

// type User = {
//     name: string;
//     Id: number;
//     course: string;
// }

// let user1: User = {
//     name: "aqsa",
//     Id: 123,
//     course: "web and app development"
// };

// let user2: User = {
//     name: "hafsa",
//     Id: 345,
//     course: "tecno kids"
// };

// type Cars = {
//     brand: string;
//     model: string;
//     year: number;
// }

// let myCars: Cars = {    // : ke bd type assign krengy type bnae hoe 
//     brand: "honda",
//     // model: 23,           // error
//     model: "civic",     
//     year: 2002
// };

//////Array with Type Alias  //// ye array srf strings rkhega, koi aur type nahi.

// let fruits: string[] = ["apple" , "banana" , "strawberry"];

// let numbers: number[] = [1, 2 , 3 , 4];    // array of numbers 

// type User = {        
//     name: string;
//     Id: number;
//     contact: number;
//     hasNic: boolean;
// }
// let users: User[] = [    //Yhn users ek array hai jisme do objects hai dono objects User ki shape follow kr rhe ha
//     {                    //User[] tabhi use hota hai jab apko multiple objects (same shape ke) par kaam karna ho.
//         name: "aqsa",
//         Id: 123,
//         contact: 234909,
//         hasNic: true,
//     },
//     {
//         name: "sara",
//         Id: 1098,
//         // id missing hai!  <-- ERROR aayegi
//         contact: 89870,
//         hasNic: false,
//     }

/////////////////////// ///////////////  Interfaces (only for objects)

//Interface bhi type define karne ka way h, lkn ye mostly objects ki shape define karne ke liye use hota hai.

// interface Animal {   //Ye ek base/parent interface hai jo do properties define karta hai:
//     name: string;
//     sound: string;
// }

// /// /// Child Interface (Extends)

// interface Dog extends Animal {   //Dog interface, Animal interface ko extend kr rha  
//      breed: string;              //Dog has name aur sound (inherit from animal)
//                                  //Dog ne apni ek nai property add ki: breed
// }                             
   
// let myDog: Dog = {
//     name: "meka",
//     sound: "hoohohoh",
//     breed: "etc",
// }

// let myDog2: Dog = {
//     name: "mecho",
//     sound: "baobaobao", //error jb tk nh jaega jb tk Dog ki sri values na lekh li jae 
// }
 
// ///////Multi-Level Inheritance (Chain)

// interface Movies {
//     name: string;
//     famousGirlCharacter: string;
//     famousBoyCharacter: string;
// }

// interface Movies2 extends Movies {
//      basedOn: string;
//      releaseYear: number;
// }

// interface Movies3 extends Movies2 {
//     rating: string;
// }

// let moviesReviews: Movies3 = {
//     name: "all of us are dead",
//     famousGirlCharacter: "ON-JO",
//     famousBoyCharacter: "Cheong-son",
//     basedOn: "zoombies",
//     releaseYear: 2023,
//     rating: "10 out of 10"
// };

///////////// Union Types (|) Union means hai "ya ye ya wo" - multiple types mein se koi bhi ek.

// type Union = string | boolean ;
// let data: Union = "aqsa";
// data = true;
// data = 23;  // error 

// type ID = string | number;    //Real life mai ID kabhi text ("USR001") 
// let data: ID = "hello";       // kbhi number (12345) eslie ye union bohot common use hota hai.
// data = 234;                  


// Normal array mai  ek type ki values rkh skte hai

// let arr: string[] = ["hammad" , "hafsa" , "sana"];
// let num: number[] = [23, 45 , 5];

// arr mai number dlne ki try krein TypeScript error dega

// // arr.push(24);  /// error
// num.push(21);     
// console.log(num);


/////////union with string and number but array ki form mai chye //// array with union

// type Union = string | number;
// let strNum: Union[] = ['apple' , 3 , 9 , 'mango'] /// Union[] array h jska har element Union type ka hona chahiye (mtlb string ya number)

// type Product = string | number;
// let ProductDetails: Product[] = ["hammad", 66 , 90 , 13 , 'aqsa'];

// type ProductID = string | number;
// let ids: ProductID[] = ["AGF-567" , 2309 , "ww-23-8" , 90];
// console.log(ids);

////////Literal Types with Union

//// Literal type means var ki value ko exact fixed value(s) tak limit krdo (balke specific values)

// Normal type - koi bhi string chal jayegi

// let color1: string = "red";           // let ke sth type tb define krty jb ek hi variable ke lye chye again use nhi krna
// color1 = "purple";
// color1 = "orange";

// Literal type - sirf exact values allowed hain

// type Color2 = "red" |  "purple" | "yellow"; // srf yehi values string mai dal skhty
// let Color2 = "red";                           // Jab ye type multiple jagah use karna ho tb type lekhty
// Color2 = "yellow";
// Color2 = "purple"; 
// Color2 = "black";   // ERROR

// type Size1 = "sm" | "md" | "lg" | "Xl" | "XXL";
// let sz: Size1 = "md";
// let sz1: Size1 = "Xl";
// let sz2: Size1 = "sm";
// let sz3: Size1 = "kl" // error

////////////////////////////////

// type Buttoncolor = "red" | "yellow" | "blue";
// function setButtonColor(color: Buttoncolor ){
// console.log(`button ka color ${color} hai`);  //${...} Js expression likh skte hae r wo evaluate hokr uski value string mein "inject" ho jati hai.
// }
// setButtonColor("yellow");
// setButtonColor("pink") /// error

/////// Example 1: Order Status

// type Orderstatus = "requesting" | "confirmed" | "pending" | "delivered" | "cancelled" | "shipped";
// function checkOrderStatus(status: Orderstatus){
//   console.log(`your order status ${status}`);
// }
// checkOrderStatus("requesting");
// checkOrderStatus("pending");



/////////////NORMAL RETURN

// function add(): number {
//   return 5;         ////return ka matlab hota hai fnx ke andar se koi value bhr bhjna
// }

// let x = add();
// console.log(x);

/////// FUNCTION TYPES


// a is just a parameter name : type define krh 
// => Ye arrow fnx ka syntax hai, means (kya return karega edr number or void return krh)
// jo number leta hai but kch return nahi karta (void)


// type fnx = (a: number) => number;
// type NullFunc = (a: number) => void; 


// let myFunc:NullFunc = (a)=>{      
//   console.log(a , ' hello')    
// };

// myFunc(55); //55 ' hello'
// myFunc("22") // error bcz myFunc return number not string

// function minus(): void{
//  return 9;    //void ka matlab hai function koi value return nahi karta
// }

// let y = minus(); 
// console.log(x);

/////////////////////// FUNCTION FOR ADDING TWO NUMBER 

// type Addsum = (a: number , b: number , c: number) => number;  // a and b ki type number hae er vo ek number hi return krega

// let add: Addsum = (a, b , c) => {   //  a aur b automatically number samjhe jayenge
//     return a + b + c;              //Result func se bhr bhj do (return)
// }
// console.log(add(4,8,2));  // 14  // add call hoa er usme a b c ko lekr return kia a + b + c

////////////////////// FUNCTION FOR STRING

// type Greetfunc = (name: string)  => string; // return ks type mai krega 

// let greet: Greetfunc = (name) => {
//     return `my name is ${name}`
// };

// console.log(greet("hammad"));

/////////////////// FUNCTION FOR BOOLEAN 

// type Isinput = (age: number) => boolean;

// let output: Isinput = (age) => {
//     return age>=18;
// };

// console.log(output(20));  // true 
// console.log(output(13));  // false 

// type LogFunc = (message: string) => void;

// let logMessage: LogFunc = (message) => {
//   console.log("LOG:", message); // edr return nh krwya kch 
// };

// logMessage("Server start ho gaya"); 


