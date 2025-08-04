const element1=React.createElement("h1",{id:"first", className:"Rahul, ", style: {backgroundColor:"red", fontSize:"30px", color:"white"}}, "Hello Coder Army");
const element2=React.createElement("h2",{id:"Second", className:"suraj, ", style: {backgroundColor:"blue", fontSize:"30px", color: "white"}}, "Hello Coder Army");
// Reactdom.render(element, document.getElementById('root'));
const div1=React.createElement('div', {}, [element1, element2]);



const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(div1)