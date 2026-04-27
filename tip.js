function calculateTip(){
    let bill = parseInt(document.getElementById("billAmount").value)
    let tipPercentage = parseInt(document.getElementById("tipPercentage").value)
    let people = parseInt(document.getElementById("people").value)


    let tip = (bill*tipPercentage)/100;
    let totalBill = bill+tip;
    let perPerson = totalBill/people;

    document.getElementById("totalTip").innerHTML=tip.toFixed(2);
    document.getElementById("totalBill").innerHTML=totalBill.toFixed(2);
     document.getElementById("totalPerson").innerHTML=totalperson.toFixed(2);

     document.getElementById("result").style.display = "block";
    
}
function resetCalculator() {

    document.getElementById("billAmount").value="";
    document.getElementById("tipPercentage").value="";
 document.getElementById("people").value="";

}