/*
function topics(){
    let category = prompt('choose a topic : math, science or general knowledge');
    return category
}
*/
const topics = () =>{
    let category = prompt('choose a topic : math, science or general knowledge');
    return category
}
let score = 0;
function mathQuiz(){
    const question1 = prompt('what is 4*7')
    if(question1 == 28){
        alert('correct')
        score++;
    }
    else{
        alert('false')
    }

    const question2 = prompt('what is 3^3')
    if(question2 == 27){
        alert('correct')
        score++;
    }
    else{
        alert('false')
    }

    const question3 = prompt('what is the first 4 digits of pi?')
    if(question3 == '3.141'){
        alert('correct')
        score++;
    }
    else{
        alert('false')
    }
}
function scienceQuiz(){
    const science1 = prompt('what is the first element in the periodic table')
    if (science1 == 'hydrogen'){
        alert('correct')
        score++;
    }
        else{
            alert('false')
        }
    const science2 = prompt('how many bones are in the human body')
    if (science2 == '206'){
        alert('correct')
        score++;
    }
        else{
            alert('false')
        }
    const science3 = prompt('what is the ph level of pure water')
    if (science3 == '7'){
        alert('correct')
        score++;
    }
        else{
            alert('false')
        }
}
function generalKnowledge(){
    const general1 = prompt('what is the tallest mountain in Africa')
    if(general1 == 'Kilimanjaro'){
        alert('correct')
        score++;
    }
    else{
        alert('false')
    }
    const general2 = prompt('what is the largest land animal')
    if(general2 == 'elephant'){
        alert('correct')
        score++;
    }
    else{
        alert('false')
    }
    const general3 = prompt('who invented the world wide web')
    if(general3 == 'tim berners lee'){
        alert('correct')
        score++;
    }
    else{
        alert('false')
    }
}

function selectedTopic(){
    const picked = topics()
    if(picked === 'math'){
        mathQuiz();
    }
    else if(picked === 'science'){
        scienceQuiz();
    }
    else if (picked === 'general knowledge'){
        generalKnowledge();
    }
    else{
        alert('we do not have that category')
        return;
    }
    alert(`your final score is ${score}`)
}
selectedTopic()