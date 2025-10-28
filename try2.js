let para=document.querySelector("#p");
let para1=para.innerText=`<table>
// <tr>
// <td><h1>hiii</h1></td>
// <td><h1>hello</h1></td>
// </tr>
// </table>`
// console.log(para1);

const data=[
     ["Name", "Age", "City"],
      ["Alice", 25, "New York"],
      ["Bob", 30, "London"],
      ["Charlie", 28, "Paris"]
];
const table=document.createElement("table");
table.border="1";
data.forEach((rowdata)=>{
    const rowdata=document.createElement("tr");

    rowdata.forEach((celldata)=>{
        const cell=document.createElement("td");
        cell.innerText=celldata;

    });
    table.appendChild(row);

});
document.body.appendChild(table);