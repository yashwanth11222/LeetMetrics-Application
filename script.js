let usernameinput = document.getElementById("uname");
let searchbutton = document.getElementById("search");
let easyprogress = document.querySelector(".easy-progress");
let mediumprogress = document.querySelector(".medium-progress");
let hardprogress = document.querySelector(".hard-progress");
let statcard = document.querySelector(".stat-card");
let easylevel = document.getElementById("easy-level");
let mediumlevel = document.getElementById("medium-level");
let hardlevel = document.getElementById("hard-level");
let statscontainer = document.querySelector(".stats-container");
let statdata = document.getElementById("stat");


function validateusername(username){
    if(username === ""){
        alert("nothing entered");
        return false;
    }
    const name = /^[A-Za-z0-9_-]+$/;
    const match = name.test(username);
    if(!match){
        alert("invalid username!!")
        return false
    }
    return match
}

function updateProgress(solved,total,level,circle){
    console.log("inside");
    const progressDegree = (solved/total)*100;
    circle.style.setProperty("--progress-degree",`${progressDegree}%`);
    level.textContent = `${solved}/${total}`;
    statscontainer.style.display = "flex";
}

function displayuserdata(uData){
    console.log("hello");
    if(!uData.data.matchedUser){
        return false;
    }
    console.log("after return")
    const totalquestions = uData.data.allQuestionsCount[0].count;
    const totaleasyq = uData.data.allQuestionsCount[1].count;
    const totalmediumq = uData.data.allQuestionsCount[2].count;
    const totalhardq = uData.data.allQuestionsCount[3].count;

    const solvedquestions = uData.data.matchedUser.submitStats.acSubmissionNum[0].count;
    const solvedeasyq = uData.data.matchedUser.submitStats.acSubmissionNum[1].count;
    const solvedmediumq = uData.data.matchedUser.submitStats.acSubmissionNum[2].count;
    const solvedhardq = uData.data.matchedUser.submitStats.acSubmissionNum[3].count;

    updateProgress(solvedeasyq,totaleasyq,easylevel,easyprogress);
    updateProgress(solvedmediumq,totalmediumq,mediumlevel,mediumprogress);
    updateProgress(solvedhardq,totalhardq,hardlevel,hardprogress);

    const cardsData = [
        {
            label:"Overall Submissions", value: uData.data.matchedUser.submitStats.totalSubmissionNum[0].submissions
        },
        {
            label:"Easy Submissions", value: uData.data.matchedUser.submitStats.totalSubmissionNum[1].submissions
        },
        {
            label:"Medium Submissions", value: uData.data.matchedUser.submitStats.totalSubmissionNum[2].submissions
        },
        {
            label:"Hard Submissions", value: uData.data.matchedUser.submitStats.totalSubmissionNum[3].submissions
        }
    ];
    console.log(cardsData);
    statcard.innerHTML = cardsData.map(cdata => {
        return `<div id="card">
            <p>${cdata.label}</p>
            ${cdata.value}
        </div>`
    }).join("")
    return true;
}

async function fetchuserdata(username){
    // const url = `https://leetcode-stats-api.herokuapp.com/${username}`;

    // {"data":
    //     {"allQuestionsCount":
    //         [{"difficulty":"All","count":3787},{"difficulty":"Easy","count":918},{"difficulty":"Medium","count":1974},{"difficulty":"Hard","count":895}],
    //         "matchedUser":
    //         {"submitStats":
    //             {"acSubmissionNum":[{"difficulty":"All","count":286,"submissions":583},{"difficulty":"Easy","count":114,"submissions":233},{"difficulty":"Medium","count":157,"submissions":312},{"difficulty":"Hard","count":15,"submissions":38}],
    //             "totalSubmissionNum":[{"difficulty":"All","count":288,"submissions":885},{"difficulty":"Easy","count":114,"submissions":319},{"difficulty":"Medium","count":158,"submissions":514},{"difficulty":"Hard","count":16,"submissions":52}]}}}}

    try{
        searchbutton.value = "Searching...";
        searchbutton.disabled = true;
        statscontainer.style.display = "none";
        const proxyurl = "https://cors-anywhere.herokuapp.com/";
        const url = "https://leetcode.com/graphql/";
        const graphql = {
        query:
        `query getUserStats($username: String!){
            allQuestionsCount{
                difficulty
                count
            }
            matchedUser(username: $username){
                submitStats{
                    acSubmissionNum{
                        difficulty
                        count
                        submissions
                    }
                    totalSubmissionNum{
                        difficulty
                        count
                        submissions
                    }
                }
            }
        }`,
        variables:{
            "username": username
        },
    }
        const headers = {
                "Content-Type" : "application/json"
            }

        const response = await fetch(proxyurl+url,{method:"POST",headers:headers,body:JSON.stringify(graphql)});
        if(!response.ok){
            throw new Error("unable to fetch user data!!");
        }
        const data = await response.json();
        console.log("data:",data);
        if(!displayuserdata(data)){
            // statscontainer.innerHTML = "<p>no user found with this username!!</p>";
            // statscontainer.style.display = "flex";
            alert("user doesnot exist!!")
        };
    }
    catch(error){
        console.log("hii",error);
        statscontainer.innerHTML = "<p>no data found!!</p>";
    }
    finally{
        searchbutton.value = "search";
        searchbutton.disabled = false;
    }
}

searchbutton.addEventListener("click", function(){
    const username = usernameinput.value;
    if (validateusername(username)){
        fetchuserdata(username);

    }
    // console.log(username);
    // easylevel.innerText = username;
})

// {
//   "data": {
//     "allQuestionsCount": [{
//       "difficulty": "All",
//       "count": 3787
//     },
//     {
//       "difficulty": "Easy",
//       "count": 918
//     },
//     {
//       "difficulty": "Medium",
//       "count": 1974
//     },
//     {
//       "difficulty": "Hard",
//       "count": 895
//     }],
//     "matchedUser": {
//       "submitStats": {
//         "acSubmissionNum": [{
//           "difficulty": "All",
//           "count": 286,
//           "submissions": 583
//         },
//         {
//           "difficulty": "Easy",
//           "count": 114,
//           "submissions": 233
//         },
//         {
//           "difficulty": "Medium",
//           "count": 157,
//           "submissions": 312
//         },
//         {
//           "difficulty": "Hard",
//           "count": 15,
//           "submissions": 38
//         }],
//         "totalSubmissionNum": [{
//           "difficulty": "All",
//           "count": 288,
//           "submissions": 885
//         },
//         {
//           "difficulty": "Easy",
//           "count": 114,
//           "submissions": 319
//         },
//         {
//           "difficulty": "Medium",
//           "count": 158,
//           "submissions": 514
//         },
//         {
//           "difficulty": "Hard",
//           "count": 16,
//           "submissions": 52
//         }]
//       }
//     }
//   }
// }