
const bookMarkForm = document.forms['bookMarkForm'];
let sites = [];
if(localStorage.getItem("sites") != null){
    sites = JSON.parse(localStorage.getItem("sites"))
}
bookMarkForm.onsubmit = (e)=>{
    e.preventDefault();
    const student = {
        studentId:bookMarkForm.studentId.value,
        studentName:bookMarkForm.studentName.value,
        major:bookMarkForm.major.value,
        gpa:bookMarkForm.gpa.value,
    };
    sites.push(student);
    localStorage.setItem("sites",JSON.stringify(sites));
    disblaysites();
}
const disblaysites = ()=>{
    const result = sites.map((student,index)=>{
        return `<tr>
        <td>${index}</td>
        <td>${student.studentId}</td>
        <td>${student.studentName}</td>
        <td>${student.major}</td>
        <td>${student.gpa}</td>
        <td><button class="btn btn-danger" onclick=removeSite(${index})>delete</button></td>
        </tr> 
        `
    }).join('');
 document.querySelector(".data").innerHTML=result;

}
disblaysites();
const removeSite = (index)=>{
    sites.splice(index,1);
    localStorage.setItem("sites",JSON.stringify(sites));
    disblaysites();
}