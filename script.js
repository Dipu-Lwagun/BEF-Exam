// const question = [
//   { ques:"Fastest land animal?", a:"Lion", b:"Cheetah", c:"Elephant", d:"Dog", correct:"b" },
//   { ques:"Longest lifespan animal?", a:"Frog", b:"Dog", c:"Tortoise", d:"Elephant", correct:"c" },
//   { ques:"Tallest animal?", a:"Horse", b:"Elephant", c:"Kangaroo", d:"Giraffe", correct:"d" }
// ];

// let index = 0;
// let total = question.length;
// let userAnswers = [];
// let right = 0;
// let wrong = 0;

// const card = document.getElementById("card");

// function loadQuestion(){
//   if(index === total){
//     showResult();
//     return;
//   }

//   const q = question[index];

//   card.innerHTML = `
//     <h2 class="text-lg font-bold mb-2">${index+1}. ${q.ques}</h2>

//     ${["a","b","c","d"].map(opt => `
//       <div class="mb-2">
//         <input type="radio" name="option" value="${opt}" 
//           ${userAnswers[index]===opt ? "checked":""}
//           onchange="saveAnswer('${opt}')">
//         <label>${q[opt]}</label>
//       </div>
//     `).join("")}

//     <div class="flex justify-between mt-4">
//       <button onclick="previous()" class="px-3 py-1 bg-gray-400 rounded">Previous</button>
//       <button onclick="next()" class="px-3 py-1 bg-blue-500 text-white rounded">Next</button>
//       <button onclick="submitQuiz()" class="px-3 py-1 bg-green-500 text-white rounded">Submit</button>
//     </div>
//   `;
// }

// function saveAnswer(val){
//   userAnswers[index] = val;
// }

// function next(){
//   if(index < total-1){
//     index++;
//     loadQuestion();
//   }
// }

// function previous(){
//   if(index > 0){
//     index--;
//     loadQuestion();
//   }
// }

// function submitQuiz(){
//   right = 0;
//   wrong = 0;

//   userAnswers.forEach((ans,i)=>{
//     if(ans === question[i].correct) right++;
//     else wrong++;
//   });

//   showResult();
// }

// function showResult(){
//   localStorage.setItem("total", total);
//   localStorage.setItem("right", right);
//   localStorage.setItem("wrong", wrong);

//   card.innerHTML = `
//     <div id="result">
//       <h2 class="text-xl font-bold mb-2">Final Result</h2>
//       <p><b>Name:</b> ${localStorage.getItem("username")}</p>
//       <p><b>Total:</b> ${total}</p>
//       <p><b>Correct:</b> ${right}</p>
//       <p><b>Wrong:</b> ${wrong}</p>
//     </div>

//     <div class="flex gap-4 mt-4">
//       <button onclick="exportPDF()" 
//         class="px-4 py-2 bg-purple-600 text-white rounded">
//         Export PDF
//       </button>

//       <button onclick="resetExam()" 
//         class="px-4 py-2 bg-red-500 text-white rounded">
//         New User / Reset
//       </button>
//     </div>
//   `;
// }

// function exportPDF(){
//   const element = document.getElementById("result");
//   html2pdf().from(element).save("Quiz_Result.pdf");
// }

// function resetExam(){
//   localStorage.clear();               // sabai data hataune
//   window.location.href = "loginpage.html"; // फेरि login page
// }

// loadQuestion();
const question = [
  
{ ques:"Who is known as father of computer?", a:"Newton", b:"Charles Babbage", c:"Bernoulli", d:"Ada Lovelace", correct:"b" },

{ ques:"Which of the following memory types is the fastest in terms of access?", a:"RAM", b:"DRAM", c:"Cache", d:"ROM", correct:"c" },

{ ques:"….. controls the way the computer system functions and provides a means to interact with the computer.", a:"Application Software", b:"Operating Software", c:"Hardware", d:"Internet", correct:"b" },

{ ques:"WAN stands for?", a:"WAP Area Network", b:"Wide Array Network", c:"Wireless Area Network", d:"Wide Area Network", correct:"d" },

{ ques:"How can you apply format of one text into other text?", a:"Using Style", b:"Using Copy & Paste", c:"All", d:"Using Format Painter", correct:"c" },

{ ques:"…….. command is used to create a file.", a:"Copy", b:"Create Con", c:"Copy Con", d:"Create", correct:"c" },

{ ques:"Which function in MS Excel returns TRUE if all conditions are true?", a:"OR", b:"SUM", c:"AND", d:"IF", correct:"c" },

{ ques:"Selecting rows 5 and 6 then Insert > Row. What will happen?", a:"2 rows inserted after row 7", b:"Rows inserted after row 4", c:"2 rows inserted after row 5", d:"2 rows inserted after row 6", correct:"b" },

{ ques:"The operating system creates ____ from the physical computer.", a:"Virtual space", b:"Virtual computers", c:"Virtual device", d:"None of the above", correct:"b" },

{ ques:"____ are set of rules and procedures to control data transmission over the internet.", a:"Gateway", b:"Domains", c:"IP Address", d:"Protocol", correct:"d" },

{ ques:"Shortcut key to center align text?", a:"Ctrl+J", b:"Ctrl+L", c:"Ctrl+R", d:"Ctrl+E", correct:"d" },

{ ques:"Which key forces a page break?", a:"None", b:"Ctrl+Break", c:"Ctrl+Enter", d:"Ctrl+Alt", correct:"c" },

{ ques:"Shortcut to start presentation from current slide?", a:"Ctrl+F5", b:"F5", c:"Shift+F5", d:"Alt+F5", correct:"c" },

{ ques:"Smallest unit of data in a computer?", a:"Exabyte", b:"Byte", c:"Bogomip", d:"Bit", correct:"d" },

{ ques:"By default, number alignment in Excel is?", a:"Left", b:"Right", c:"Center", d:"Justify", correct:"b" },

{ ques:"Which is a pointing device?", a:"Mouse", b:"Joystick", c:"Lightpen", d:"Scanner", correct:"a" },

{ ques:"Which is NOT a correct method to edit a cell?", a:"Press Alt key", b:"Click Formula Bar", c:"Double click cell", d:"Press F2", correct:"a" },

{ ques:"Header and Footer are?", a:"Text on separate page", b:"Text only in print preview", c:"Text only in online layout", d:"Text on every page above body text", correct:"d" },

{ ques:"Faint image in background of document is called?", a:"Background image", b:"Watermark", c:"Style", d:"Protocol", correct:"b" },

{ ques:"F12 key opens which dialog box?", a:"Close", b:"Open", c:"Save", d:"Save As", correct:"d" },
 

{ ques:"The printed output from a computer is called?", a:"Soft copy", b:"Paper copy", c:"Hard copy", d:"Printed copy", correct:"c" },

{ ques:"MS PowerPoint is ____ software.", a:"Word processing", b:"Electronic Spreadsheet", c:"Presentation", d:"Database management system", correct:"c" },

{ ques:"Choose the odd one.", a:"Scanner", b:"Mouse", c:"Touch Panel", d:"Plotter", correct:"d" },

{ ques:"Windows 7 supports which file system?", a:"NTFS", b:"FAT", c:"Exit", d:"UNIX", correct:"a" },

{ ques:"Result of =2^3-2*2+1 in Excel is?", a:"6", b:"18", c:"13", d:"5", correct:"a" },

{ ques:"A protocol is?", a:"An operating system", b:"Interconnection pattern of computers", c:"Set of rules for communication", d:"A device for internet", correct:"c" },

{ ques:"Extension of MS Access is?", a:".accdb", b:".aXLCX", c:".EXEX", d:".XLSX", correct:"a" },

{ ques:"The procedure to close the computer is called?", a:"Close", b:"Exit", c:"Go", d:"Shutdown", correct:"d" },

{ ques:"To set background color in HTML we use?", a:"body text='color' ", b:"body='color' ", c:"body bgcolor='color'", d:"All of the above", correct:"c" },

{ ques:"Which is a standalone HTML tag?", a:"font", b:"hr", c:"b", d:"table", correct:"b" },

{ ques:"To create a checkbox in HTML?", a:"checkbox", b:"input=checkbox", c:"input type='checkbox'", d:"All of the above", correct:"c" },

{ ques:"Correct HTML for line break?", a:"br", b:"lb", c:"break", d:"newline", correct:"a" },

{ ques:"Unicode standard is?", a:"Keyboard layout", b:"Software", c:"Font", d:"Character encoding system", correct:"d" },

{ ques:"A field that uniquely identifies every row is called?", a:"Access key", b:"Primary key", c:"Foreign key", d:"Hot key", correct:"b" },

{ ques:"Command to delete an empty directory?", a:"DIR", b:"MD", c:"RD", d:"DEL", correct:"c" },

{ ques:"A collection of data in standardized format is called?", a:"Relation", b:"Database", c:"Record", d:"DBMS", correct:"b" },

{ ques:"Which is a valid IP address?", a:"192.168.56.115", b:"956.168.2.1", c:"192.956.2.3", d:"All of the above", correct:"a" },

{ ques:"What is the full form of USB?", a:"Universal System Bus", b:"United Serial Bus", c:"Universal Serial Bus", d:"Uniform System Bus", correct:"c" },

{ ques:"What is the full form of BIOS?", a:"Basic Input Output System", b:"Binary Input Output System", c:"Basic Internal Operating System", d:"Boot Input Output Service", correct:"a" },

{ ques:"What is the full form of CMOS?", a:"Computer Metal Oxide System", b:"Complementary Metal Oxide Semiconductor", c:"Central Memory Operating System", d:"Common Metal Oxide Source", correct:"b" },

{ ques:"What is the full form of PATA?", a:"Parallel Advanced Technology Attachment", b:"Primary Advanced Transfer Access", c:"Parallel Access Transfer Architecture", d:"Private ATA", correct:"a" },

{ ques:"What is the full form of WAN?", a:"Wide Area Network", b:"Wireless Area Network", c:"World Access Network", d:"Web Area Network", correct:"a" },

{ ques:"What is the function of CTRL + C?", a:"Paste", b:"Cut", c:"Copy", d:"Undo", correct:"c" },

{ ques:"What is the function of CTRL + X?", a:"Copy", b:"Cut", c:"Paste", d:"Redo", correct:"b" },

{ ques:"What is the function of CTRL + V?", a:"Paste", b:"Cut", c:"Copy", d:"Delete", correct:"a" },

{ ques:"What is the function of CTRL + Z?", a:"Redo", b:"Copy", c:"Undo", d:"Paste", correct:"c" },

{ ques:"What is the function of DELETE key?", a:"Remove permanently", b:"Copy file", c:"Rename file", d:"Open file", correct:"a" },

{ ques:"What is the function of SHIFT + DELETE?", a:"Send to Recycle Bin", b:"Permanent delete", c:"Copy", d:"Undo", correct:"b" },

{ ques:"What is the function of CTRL + ENTER?", a:"New line", b:"Page break", c:"Save file", d:"Close file", correct:"b" },

{ ques:"What is the function of CTRL + J in MS Word?", a:"Left align", b:"Right align", c:"Center align", d:"Justify", correct:"d" }



];

let index = 0;
let total = question.length;
let userAnswers = [];
let right = 0;
let wrong = 0;

const card = document.getElementById("card");

function loadQuestion(){
  if(index === total){
    showResult();
    return;
  }

  const q = question[index];

  card.innerHTML = `
    <h2 class="text-lg font-bold mb-2">${index+1}. ${q.ques}</h2>

    ${["a","b","c","d"].map(opt => `
      <div class="mb-2">
        <input type="radio" name="option" value="${opt}" 
          ${userAnswers[index]===opt ? "checked":""}
          onchange="saveAnswer('${opt}')">
        <label>${q[opt]}</label>
      </div>
    `).join("")}

    <div class="flex justify-between mt-4">
      <button onclick="previous()" class="px-3 py-1 bg-gray-400 rounded">Previous</button>
      <button onclick="next()" class="px-3 py-1 bg-blue-500 text-white rounded">Next</button>
      <button onclick="submitQuiz()" class="px-3 py-1 bg-green-500 text-white rounded">Submit</button>
    </div>
  `;
}

function saveAnswer(val){
  userAnswers[index] = val;
}

function next(){
  if(index < total-1){
    index++;
    loadQuestion();
  }
}

function previous(){
  if(index > 0){
    index--;
    loadQuestion();
  }
}

function submitQuiz(){
  right = 0;
  wrong = 0;

  userAnswers.forEach((ans,i)=>{
    if(ans === question[i].correct) right++;
    else wrong++;
  });

  showResult();
}

function showResult(){
  localStorage.setItem("total", total);
  localStorage.setItem("right", right);
  localStorage.setItem("wrong", wrong);

  const percent = Math.round((right /total) * 100);
  const status =percent < 30 ? "Fail" :"Pass"

  let reviewHTML = "";

  question.forEach((q,i)=>{
    const userAns = userAnswers[i];
    const correctAns = q.correct;
    const isCorrect = userAns === correctAns;

    reviewHTML += `
      <div class="border p-3 mt-3 ${isCorrect ? 'bg-green-100' : 'bg-red-100'}">
        <p><b>Q${i+1}:</b> ${q.ques}</p>
        <p>Your Answer: ${userAns ? q[userAns] : "Not Answered"}</p>
        <p>Correct Answer: ${q[correctAns]}</p>
      </div>
    `;
  });

  card.innerHTML = `
    <div id="result">
      <h2 class="text-xl font-bold mb-2">Final Result</h2>
      <p><b>Name:</b> ${localStorage.getItem("username")}</p>
      <p><b>Total:</b> ${total}</p>
      <p><b>Correct:</b> ${right}</p>
      <p><b>Wrong:</b> ${wrong}</p>
      <p><b>Percentage:</b> ${percent}%</p>
      <p class="text-lg font-bold ${percent < 30 ? 'text-red-600' : 'text-green-600'}">
        Status: ${status}
      </p>
    </div>

    <div class="flex gap-4 mt-4">
      <button onclick="exportPDF()" class="px-4 py-2 bg-purple-600 text-white rounded">Export PDF</button>
      <button onclick="resetExam()" class="px-4 py-2 bg-red-500 text-white rounded">New User</button>
    </div>

    <h3 class="text-lg font-bold mt-4">Mistake Review</h3>
    ${reviewHTML}
  `;
}

function exportPDF(){
  const element = document.getElementById("card");
  html2pdf().from(element).save("Quiz_Result_With_Review.pdf");
}

function resetExam(){
  localStorage.clear();
  window.location.href = "index.html";
}

loadQuestion();
