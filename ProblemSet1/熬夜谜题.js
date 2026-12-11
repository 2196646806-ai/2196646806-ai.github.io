var answer = ["猫","小猫"，"猫咪"，"cat"];
var reason = "馍一熬喵～";

function sayHello(){
  var response=prompt("馒头熬夜会变成什么呢？")

  var x =document.getElementById('reason')
  x.style.fontSize="25px";
  x.style.color="pink";
}
function showAnswer() {
      var box = document.getElementById("reason");
      box.innerText = "答案：" + answer + "，原因：" + reason;
      box.style.color = "green";}
