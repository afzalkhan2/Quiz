var container = document.getElementById("container")

var QuizData = [
    {
        question: "HTML STAND FOR",
        options: ["HYPER TEXT MARKUP LANGUGAE", "H2", "H3", "H4"],
        type: "radio",
        correctOptions: "H2"
    },
    {
        question: "headig tag",
        options: ["b", "H2", "H3", "p"],
        type: "checkbox",
        correctOptions: ["H2", "H3",],

    },
    {
        question: "2+2*2",
        options: ["6", "8", "2", "0"],
        type: "radio",
        correctOptions: "6"
    },
]


var index = 0;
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
        button.setAttribute('onclick','alert("Test submitted")')
        
    }
    else{
         button.innerText = "Next"
         button.setAttribute("onclick", "ShowNext()")
    }
    
    container.append(h1, ul, button)


}

function ShowNext() {
    index = index + 1
    showQuizQuestion()

}

showQuizQuestion()