var container = document.getElementById("container")

var QuizData = [
    {
        question: "HTML STAND FOR",
        options: ["HYPER TEXT MARKUP LANGUGAE", "H2", "H3", "H4"],
        type: "radio",
        correctOptions: "HYPER TEXT MARKUP LANGUGAE",
    },
    {
        question: "headig tag",
        options: ["b", "H2", "H3", "p"],
        type: "checkbox",
        correctOptions:["H2","H3"],

    },
    {
        question: "2+2*2",
        options: ["6", "8", "2", "0"],
        type: "radio",
        correctOptions: "6",
    },
]


var index = 0
var score = 0
function showQuizQuestion() {
    container.innerHTML = ""

    var ul = document.createElement("ul")
    var h1 = document.createElement("h1")
    h1.innerText = QuizData[index].question
    if (QuizData[index].type == "radio") {

        for (var i = 0; i < QuizData[index].options.length; i++) {
            var li = document.createElement("li")
            var inp = document.createElement("input")
            inp.type = "radio"
            inp.setAttribute("id", `option${i}`)
            inp.setAttribute("name", "Quiz")
            inp.setAttribute("value", QuizData[index].options[i])
            var label = document.createElement("label")
            label.innerText = QuizData[index].options[i]
            label.setAttribute("for", `option${i}`)

            li.appendChild(inp)
            li.appendChild(label)
            ul.appendChild(li)

        }


    }

    else if (QuizData[index].type == "checkbox") {

        for (var i = 0; i < QuizData[index].options.length; i++) {
            var li = document.createElement("li")
            var inp = document.createElement("input")
            inp.type = "checkbox"
            inp.setAttribute("id", `option${i}`)
            inp.setAttribute("name", "Quiz")
            inp.setAttribute("value", QuizData[index].options[i])
            var label = document.createElement("label")
            label.innerText = QuizData[index].options[i]
            label.setAttribute("for", `option${i}`)

            li.appendChild(inp)
            li.appendChild(label)
            ul.appendChild(li)

        }


    }

     var button = document.createElement("button")

    if(QuizData.length-1==index){
         button.innerText = "Submit"
        button.setAttribute('onclick','submit()')
        
    }
    else{
         button.innerText = "Next"
         button.setAttribute("onclick", "ShowNext()")
    }
    
    container.append(h1, ul, button)


}

function ShowNext() {

    var liItems=container.childNodes[1].childNodes
    var check=false;

    for(var i=0;i<liItems.length;i++){


        if(QuizData[index].type=="radio"){

        if(liItems[i].childNodes[0].checked == true)
        {

            check=true;
            if(QuizData[index].correctOptions==liItems[i].childNodes[0].value)
            {
                score += 1;
                   
            }
            break;
        }
        
    }
    else if(QuizData[index].type=="checkbox"){


        if(liItems[i].childNodes[0].checked == true)
        {
            var givenScore=1/QuizData[index].correctOptions.length
            
            if(liItems[i].childNodes[0].checked==true){

                check=true
                var checkAnswar=QuizData[index].correctOptions.indexOf(liItems[i].childNodes[0].value)

                if(checkAnswar!=-1){

                    score += givenScore
                }
            }
        }

    }

    }


    if(check==true){

    index = index + 1
    showQuizQuestion()
    
    }
    else{

        alert("Please at least One option ")
    }


}

function submit(){


    var liItems=container.childNodes[1].childNodes
    var check=false;

    for(var i=0;i<liItems.length;i++){

               if(QuizData[index].type=="radio"){

        if(liItems[i].childNodes[0].checked == true)
        {

            check=true;
            if(QuizData[index].correctOptions==liItems[i].childNodes[0].value)
            {
                score += 1;
                   
            }
            break;
        }
        
    }
    else if(QuizData[index].type=="checkbox"){


        if(liItems[i].childNodes[0].checked == true)
        {
            var givenScore=1/QuizData[index].correctOptions.length
            
            if(liItems[i].childNodes[0].checked==true){

                check=true
                var checkAnswar=QuizData[index].correctOptions.indexOf(liItems[i].childNodes[0].value)

                if(checkAnswar!=-1){

                    score += givenScore
                }
            }
        }

    }

    }

    if(check==true){

       alert("Your result is  "+ score)
    
    }
    else{

        alert("Please at least One option ")
    }

}

showQuizQuestion()