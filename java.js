function grade() {
  function score(id) {
    return Number(document.getElementById(id).value); 
  }
  
  var attendance = score("attend");
  var quiz = score("quiz");
  var exam = score("exam");
  
  var total = (attendance * 0.25) + (quiz * 0.25) + (exam * 0.5);
  
  var grade;
  var chat;
  
  if (total >= 90) {
    grade = "With Honor";
    chat = "Perfect Your Smart!!"
    
    
  } else if (total >= 75) {
    grade = "Passed";
    chat = "Goodjob keep it up boy"
    
  } else {
    grade = "Failure";
    chat = "Nice try "
  }
  
  document.getElementById("result").innerHTML = "Your Average is:  " + total + "%<br><br>"+grade +"<br><br>" +chat;}