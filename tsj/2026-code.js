
function openQuestion(event) {

    const id = event.target.id;
    var dailyDoubleFlag = false;
    var questionText;
    
    // Give this a nonexistent id if you want no daily double
    if (id === '21') {
        dailyDoubleFlag = true;
        questionText = 'DAILY DOUBLE';
    }
    else {
        questionText = getQuestionText(id);
    }

    event.target.innerHTML = dailyDoubleFlag ? 
       '<FONT SIZE=+3>' + questionText + '</FONT>' :
       '<FONT SIZE=-5>' + questionText + '</FONT>';

    var SimpleLightbox = window.SimpleLightbox;

    var questionDiv = '';
    questionDiv += '<div class="contentInPopup">';
    questionDiv += dailyDoubleFlag ? '<table><tr><td class="dailydouble">' : '<table><tr><td class="questiontext">';
    questionDiv += questionText;
    questionDiv += '</td></tr></table>';
    questionDiv += '</div>';

    setTimeout(() => {  

        if (dailyDoubleFlag) {
           dailyDoubleFlag = false;
           SimpleLightbox.defaults.afterClose = () => {
              
              var ddQuestionDiv = '';
              ddQuestionDiv += '<div class="contentInPopup">';
              ddQuestionDiv += '<table><tr><td class="questiontext">';
              ddQuestionDiv += getQuestionText(id);
              ddQuestionDiv += '</td></tr></table>';
              ddQuestionDiv += '</div>';
              
              SimpleLightbox.defaults.afterClose = () => {};
              SimpleLightbox.open({
                 content: ddQuestionDiv,
                 elementClass: 'slbContentEl',
              });
              closeButtonHack();
           }
        }

        SimpleLightbox.open({
            content: questionDiv,
            elementClass: 'slbContentEl',
        });
        
        closeButtonHack();
        blankOut(event);
    }, 800);

    return;
}

function blankOut(event) {
    event.target.innerHTML = " ";
    event.target.style.backgroundColor = "darkblue";
    return;
}

function revertToInit(event) {
	
	 var rowNumber = event.target.classList[1];
    event.target.innerHTML = rowNumber;
	 event.target.style.backgroundColor = "blue";
    return;
}

function closeButtonHack() {
    $('.slbCloseBtn').empty();
    return;
}

document.querySelectorAll('#catboardid td').forEach(function (cell) { return cell.addEventListener("click", function (event) {
    // Here, `this` refers to the element the event was hooked on
    //let td = event.target;
    //let id: string = td.id;
    var innerHTML = event.target.innerHTML;
    revealCategory(event);

}); });

document.querySelectorAll('#boardid td').forEach(function (cell) { return cell.addEventListener("click", function (event) {
    // Here, `this` refers to the element the event was hooked on
    //let td = event.target;
    //let id: string = td.id;
    var innerHTML = event.target.innerHTML;
    if (innerHTML === "100" || 
       innerHTML === "200" ||
       innerHTML === "300" ||
       innerHTML === "400" || 
       innerHTML === "1") {
        openQuestion(event);
    }
    if (innerHTML === "?") {
        blankOut(event);
    }
    if (innerHTML === " ") {
        revertToInit(event);
    }
    
}); });

function revealCategory(event) {
    
    var innerHTML = event.target.innerHTML;
    if (innerHTML === '<!--1-->') {
        event.target.innerHTML = 'GEOGRAPHY'
    }
    else if (innerHTML === '<!--2-->') {
        event.target.innerHTML = 'MINNESOTA'
    }
    else if (innerHTML === '<!--3-->') {
        event.target.innerHTML = 'SCIENCE'
    }
    else if (innerHTML === '<!--4-->') {
        event.target.innerHTML = "MOVIES";
    }
    else if (innerHTML === '<!--5-->') {
        event.target.innerHTML = "ENVIRONMENTAL BIOLOGY"
    }    
    
    event.target.style.backgroundColor = "#003333";

    return;
}

function getQuestionText(id) {

    const questions = {
        
        // category 1 GEOGRAPHY

        '00': "This is the only continent that doesn't have an active volcano.",
        '10': "The Nile is longer in length, but by any other measure, this river is the most massive in the world, discharging more than than 200,000 cubic meters per second, greater than the next seven largest rivers combined.",
        '20': "This African nation boasts more pyramids than Egypt, though they're often smaller and steeper.",
        '30': "This tiny principality between Switzerland and Austria was accidentally invaded in 2007 by 171 Swiss soldiers who got lost in the rain. Fortunately they realized their mistake, marched home, and everything was cool.",
                
        // category 2 MINNESOTA

        '01': "Their first game was played on October 6, 2000.",
        '11': "This was the Minnesotan who made the first-ever non-stop solo flight across the Atlantic Ocean.",
        '21': "A large statue of this Norwegian explorer stands in Duluth's Rose Garden.",
        '31': "According to Ojibwe legend, this Minnesota lake, the largest wholly contained within the state, got its name after a wounded moose, thought to be an evil spirit, plunged into it.",

        // category 3 SCIENCE

        '02': "It's the Japanese name for the Pleiades star cluster, which appears prominently in the automaker's brand logo with the same name.",
        '12': "The reason this insect's lifecycle is a prime number is to avoid predation from insects with other yearly cycles. The 2021 brood will next appear in the year 2038.",
        '22': "The Medes and the Lydians fought a battle on May 28, 585 BCE, the very earliest event that historians know the exact day of due to this astronomical event, which the two sides took as a sign and wrote up a hasty peace treaty.",
        '32': "Costing 62.5 trillion dollars per gram, it is by far the most expensive substance on Earth. It can only be generated by particle accelerators and in theory could be used as fuel for future spacecraft.",

        // category 4 MOVIES

        '03': "This 1986 film, directed by John Hughes, tells the story of a high school student who feigns sickness to avoid school.",
        '13': "This 2023 motion picture reportedly caused a global shortage of a specific shade of paint due to its extensive use in creating the movie's vibrant, fantastical world.",
        '23': "Of the live-action Disney remakes of animated features, this was the first to get a PG-13 rating.",
        '33': "This film from 2002 is the highest-grossing romantic comedy movie to date. It spawned two less successful sequels and a TV series that lasted just seven episodes.",

        // category 5 ENVIRONMENTAL BIOLOGY

        '04': "This is the process where a body of water becomes overly enriched with nutrients, triggering plant and algal growth.",
        '14': "This grazing mammal acts as the keystone species of the Serengeti, shaping grass height, fire frequency, and predator population, through its massive annual migration.",
        '24': "This class of synthetic industrial coolants and lubricants, banned in the U.S. in 1979, persists in sediment and fat tissue while acting as a potent endocrine disruptor and carcinogen.",
        '34': "This 15-letter word describes the type of asexual reproduction that <I>Daphnia</I> primarily use under favorable environmental conditions to rapidly produce all female offspring.",

        // Empty example

        //'01': "",
        //'11': "",
        //'21': "",
        //'31': "",
        //'41': "",

    };

    return questions[id];
}