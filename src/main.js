import { createElement, Fragment } from 'react';
import './style.css';
import { createRoot } from 'react-dom/client';
 
const fruits = ['apple', 'banana', 'orange', 'kiwi', 'mango'];



// handler
const handlebtn = () =>{
    console.log("thank you");
};

const app = document.querySelector("#app");

const view = createElement("fragment", null,
    createElement("h1", {className: "text-3xl  font-serif font-bold text-red-500 mb-3"},"Hello React"),
    createElement("p", { className: "mb-5 font-bold font-sanserif "},"Hello React Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur reprehenderit fugit provident nostrum in, corrupti molestiae laborum natus obcaecati commodi, vitae eos asperiores. Magnam quam molestiae illo quod, tempore dicta?"),
    createElement("ul", { className: "mb-5"},
        createElement("li", { className: "border mb-1"},"Hello"),
         createElement("li", { className: "border mb-1"} , "San"),
          createElement("li", { className: "border mb-1"} , "Kyi"),
           createElement("li",{ className: "border mb-1"}  , "Tar"),
    ),
    createElement('button',{className: " bg-black text-white px-2 py-1 ", onClick: handlebtn },'learn More')
);



const root = createRoot(app);
root.render(view);
