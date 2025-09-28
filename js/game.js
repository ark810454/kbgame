const fr ={
    "niveau": "Niveau",
    "langue": "Langue",
    "competition": "Compétition",
    "pratique": "Pratique des textes",
    "logout": "Se déconnecter",
    "login": "Se connecter",
    "deb": "Débutant",
    "inter": "Intermediaire",
    "pro": "Professionel",
    "emailEr": "Email invalide! Ex: my_email@domain.ex",
    "passEr" : "Mot de passe invalide!",
    "emailVide": "Veillez renseigner votre adresse email SVP !",
    "passVide": "Entrez votre mot de passe SVP !",
    "successSign": "Creation de compte reussie !",
    "successLog": "Authentification reussie !",
    "erEmPass": "Email ou mot de passe incorrect !",
    "error" : "Vos données sont mal renseigné, veillez recommencer SVP !",
    "effacer": "Effacer",
    "fermer": "Fermer",
    "quitter":"Quitter ?",
    "noAccount": "Aucun compte connecté !",
    "noAccount2": "SVP, veillez vous connecter enfin de sauvegarder votre parcours!!!",
    "tester":"Tester",
    "restart": "Recommencer",
    "finish": "Terminer"
}
const en = {
    "niveau": "Level",
    "langue": "Language",
    "competition": "Competition",
    "pratique": "Text Practice",
    "logout": "Log Out",
    "login": "Log In",
    "deb": "Beginner",
    "inter": "Intermediate",
    "pro": "Professional",
    "emailEr": "Invalid email! Ex: my_email@domain.ex",
    "passEr": "Invalid password!",
    "emailVide": "Please enter your email address!",
    "passVide": "Please enter your password!",
    "successSign": "Account creation successful!",
    "successLog": "Authentication successful!",
    "erEmPass": "Incorrect email or password!",
    "error": "Your data is incorrect, please try again!",
    "effacer": "Clear",
    "fermer": "Close",
    "quitter": "Quit?",
    "noAccount": "No account connected!",
    "noAccount2": "Please log in to save your progress!",
    "tester": "Test",
    "restart": "Restart",
    "finish": "Finish",
    "renseign": "Fill in the fields to continue...", 
};

const langages = JSON.parse(localStorage.getItem('langages')) || []; 

function script(data) {

let timerInterval;
/* let totalSeconds = 5 * 60; // Durée initiale en secondes (5 minutes)
let currentSeconds = totalSeconds; */
let isRunning = false;

const timerElement = document.getElementById("timer");
    const games = JSON.parse(localStorage.getItem('games')) || []; 
    const AllWords = JSON.parse(localStorage.getItem('AllWords')) || []; 
    const token = JSON.parse(localStorage.getItem('token')) || []; 
    let loginAlert = document.querySelector('.loginAlert')
    loginAlert.children[1].textContent = data.noAccount
    loginAlert.children[2].textContent = data.noAccount2
    let actio = loginAlert.children[3]
    actio.children[0].textContent = data.tester
    actio.children[1].textContent = data.login
    const url = new URL(window.location.href)
    let categUrl = url.searchParams.get('categ')
    let niveauUrl =  url.searchParams.get('niveau') 
    let myId = token[0].id || 0
   if (!token[0] || token[0].id === "0") {
    loginAlert.classList.replace('hide', 'show')
    function go(){
        location.href= `login.html?categ=${categUrl}&niveau=${niveauUrl}`
    }
    function tester() {
        loginAlert.classList.replace("show","hideLoader")
        createGame(myId)
        startTimer(4,"start")
    }
   }else{
    loginAlert.classList.replace("show","hideLoader")
    createGame(myId)
    startTimer(4,"start")
     } 
     function createGame(id) {
        const wordData = {
            idUser : id,
            categ: categUrl,
            niveau : niveauUrl,
            words: {}
        }
        const userData = {
            idUser: id,
            categ: {
                debutant : {
                        categ: "debutant",
                    niveau1:{ 
                        niveau: 1,
                        score: 0,
                        success: false,
                        timing: 3*60,
                        nbrMot: 12,
                        point: 500
                    },
                    niveau2:{ 
                        niveau: 2,
                        score: 0,
                        success: false,
                        timing: 3*60,
                        nbrMot: 15,
                        point: 450
                    },
                    niveau3:{  
                        niveau: 3,
                        score: 0,
                        success: false,
                        timing: 3*60,
                        nbrMot: 18,
                        point: 400
                    },
                    niveau4:{  
                        niveau: 4,
                        score: 0,
                        success: false,
                        timing: 3*60,
                        nbrMot: 21,
                        point: 350
                    },
                    niveau5:{  
                        niveau: 5,
                        score: 0,
                        success: false,
                        timing: 3*60,
                        nbrMot: 25,
                        point: 300
                    },
                    niveau6:{  
                        niveau: 6,
                        score: 0,
                        success: false,
                        timing: 3*60,
                        nbrMot: 30,
                        point: 200
                    }
                },
                intermediaire : {
                        categ: "intermediaire",
                    niveau1:{ 
                        niveau: 1,
                        score: 0,
                        success: false,
                        timing: 2*60,
                        nbrMot: 12,
                        point: 500
                    },
                    niveau2:{  
                        niveau: 2,
                        score: 0,
                        success: false,
                        timing: 2*60,
                        nbrMot: 15,
                        point: 450
                    },
                    niveau3:{  
                        niveau: 3,
                        score: 0,
                        success: false,
                        timing: 2*60,
                        nbrMot: 18,
                        point: 400
                    },
                    niveau4:{  
                        niveau: 4,
                        score: 0,
                        success: false,
                        timing: 2*60,
                        nbrMot: 21,
                        point: 350
                    },
                    niveau5:{  
                        niveau: 5,
                        score: 0,
                        success: false,
                        timing: 2*60,
                        nbrMot: 25,
                        point: 300
                    },
                    niveau6:{  
                        niveau: 6,
                        score: 0,
                        success: false,
                        timing: 2*60,
                        nbrMot: 30,
                        point: 200
                    }
                },
                professionel : {
                        categ: "professionel",
                    niveau1:{ 
                        niveau: 1,
                        score: 0,
                        success: false,
                        timing: 1*60,
                        nbrMot: 12,
                        point: 500
                    },
                    niveau2:{  
                        niveau: 2,
                        score: 0,
                        success: false,
                        timing: 1*60,
                        nbrMot: 15,
                        point: 450
                    },
                    niveau3:{  
                        niveau: 3,
                        score: 0,
                        success: false,
                        timing: 1*60,
                        nbrMot: 18,
                        point: 400
                    },
                    niveau4:{  
                        niveau: 4,
                        score: 0,
                        success: false,
                        timing: 1*60,
                        nbrMot: 21,
                        point: 350
                    },
                    niveau5:{  
                        niveau: 5,
                        score: 0,
                        success: false,
                        timing: 1*60,
                        nbrMot: 25,
                        point: 300
                    },
                    niveau6:{  
                        niveau: 6,
                        score: 0,
                        success: false,
                        timing: 1*60,
                        nbrMot: 30,
                        point: 200
                    }
                },
            }
        }
        //localStorage.removeItem("games")
        if (Array.isArray(games) && games.length === 0) { // Vérifie si c'est un tableau vide
           
            games.push(userData); // Ajoute l'objet dans le tableau
            localStorage.setItem('games', JSON.stringify(games)); // Met à jour localStorage
        
        } else{
            let tb = []
        games.forEach(game => { 
                tb.push(game.idUser) 
        }); 
    if (tb.includes(myId)) {
        /* let ff = games.filter(item => item.idUser !== '0')
        localStorage.setItem('games', JSON.stringify(ff));
      */
    }else{
        games.push(userData); // Ajoute l'objet dans le tableau
                localStorage.setItem('games', JSON.stringify(games));
    }
    }
     } 
const results = document.querySelector('.result') 
const start = document.querySelector('.start') 
let mainInput = document.getElementById('mainInput')
let word = document.querySelector('.words')
word.classList.add('hide') 
const setting = document.querySelector('.setting svg')
const menu = document.querySelector('.menu')
let etat = false
menu.classList.add('hide')
window.addEventListener('click', ()=>{
    etat=false
    menu.classList.replace('show','hide')
    mainInput.focus()
})
menu.addEventListener('click', (e)=>{
    e.stopPropagation() 
    etat=true
    menu.classList.replace('hide','show')
})
setting.addEventListener('click', (e)=>{
    e.stopPropagation()
  
    etat =! etat;
    if (etat === true) { 
        menu.classList.replace('hide','show')
        menu.children[0].textContent = data.quitter
    }
    else{
          mainInput.focus()
        menu.classList.replace('show','hide')
    }
})


let score =  document.getElementById('score')
let jsonLang = ''
if (langages[0].langue === "fr") {
    jsonLang = '../french.json'
}else if (langages[0].langue ==="en") {
    jsonLang = '../english.json'
}
fetch(jsonLang)
.then(response =>{
    if (!response.ok) {
        throw new Error('Erreur lors de la recuperation du fichier JSON');
    }
    return response.json();
})
.then(data =>{
    let div = document.querySelector('.addPoint') 
    const allwords = document.querySelector('.allwords')
   
    let motUnique = new Set();
    let motEtat = new Array(motUnique.length).fill(false)
    const mots = data.mots

    function verifMot(){
            allwords.innerHTML = ""
        let motAleatoire= mots[Math.floor(Math.random() * mots.length)];
    if (motUnique.has(motAleatoire.toString)) {
        motAleatoire = mots[Math.floor(Math.random() * mots.length)];
        verifMot()
    }else{
        motUnique.add(motAleatoire)
        motUnique.forEach(element => {
        
            let span = document.createElement('span')
            span.textContent = element;
            allwords.appendChild(span);
            allwords.scrollTo({top: allwords.scrollHeight, behavior: 'smooth'})
        });
        return motAleatoire;
    }

    }
   
    word.textContent = verifMot()
 /*    mainInput.addEventListener('change', ()=>{
        for (let i = 0; i < motUnique.length; i++) {
            if (mainInput.value === motUnique[i]) {
                motEtat[i] = true
                allSpan[i].style = "color: var(--success);"
            }else{
                motEtat[i] = false
                 allSpan[i].style = "color: var(--danger);"
            }
          }
    }) */
    mainInput.addEventListener('input', ()=>{
        const allSpan = document.querySelectorAll('.allwords span') 
            if ( allSpan[allSpan.length-1].textContent.length === mainInput.value.length) {
            if ( allSpan[allSpan.length-1].textContent === mainInput.value) {
                allSpan[allSpan.length-1].style = "color: var(--success);" 
            }
            else{
                allSpan[allSpan.length-1].style = "color: var(--danger);"
            }
            } 
        games.forEach(game => { 
            if (game.idUser === myId) {
               Object.keys(game.categ).forEach((key, ss) =>{  
                       if (key == categUrl) { 
                           let fg = [game.categ[key].niveau1, game.categ[key].niveau2,game.categ[key].niveau3, game.categ[key].niveau4, game.categ[key].niveau5,game.categ[key].niveau6]
                           for (let i = 0; i < fg.length; i++) {  
                                   if (fg[i].niveau == niveauUrl) {
                                   
                                    if (word.textContent === mainInput.value) {
                                        div.textContent = `+${fg[i].point}`;
                                        div.style = "color: green; font-size: 40px; position: relative; left: 50px; opacity:0"
                                        div.classList.add('showPt')
                                        word.classList.add('showWord')
                                         word.style="color: green; transition: 0.2s all ease-in-out"
                                        let nn = score.textContent
                                       score.textContent = (parseInt(nn, 10) || 0) + fg[i].point;
                                       mainInput.value= ""
                                       mainInput.focus()
                                     
                                        setTimeout(() => { 
                                       word.textContent = verifMot()
                                       word.style="color: #ECEFF1";
                                                  
                                                  word.classList.remove('showWord')
                                        }, 200);
                                        setTimeout(() => {
                                            div.classList.remove('showPt') 
                                        }, 1200);
                            
                                       
                                       
                                       
                                    }else if(word.textContent.length === mainInput.value.length){
                            
                                        if (word.textContent !== mainInput.value) {
                                            div.textContent = `-${fg[i].point / 2}`;
                                            div.style = "color: red; font-size: 40px; position: relative; left: 50px; opacity:0"
                                            div.classList.add('showPt2')
                                            word.classList.add('showWord2')
                                              word.style="color: red; transition: 0s all ease-in-out"
                                        let nn = score.textContent
                                       score.textContent = (parseInt(nn, 10) || 0) - fg[i].point / 2;
                                       mainInput.value= ""
                                       mainInput.focus()
                                        setTimeout(() => { 
                                       word.textContent = verifMot()
                                       word.style="color: #ECEFF1"
                                     
                                       word.classList.remove('showWord2')
                                        }, 200);
                            
                                        setTimeout(() => {
                                              div.classList.remove('showPt2') 
                                        }, 1200);
                                        }
                                      
                                    }        
                               }
                               
                   }
                   }
                  
               })
            
            }
       });
        
    })
   
})
.catch(error=>{
    console.log('Erreur : ', error)
})

/* timer */


 

function formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600).toString().padStart(2, "0");
  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}

function updateTimer(currentSeconds) {
  timerElement.textContent = formatTime(currentSeconds);
}

function startTimer(currentSeconds, status) {
  if (!isRunning) {
    isRunning = true;
    timerInterval = setInterval(() => {
      if (currentSeconds > 0) {
        currentSeconds--;
        updateTimer(currentSeconds);
      } else {
        clearInterval(timerInterval);
        isRunning = false;
        if (status === "start") { 
            mainInput.focus();
            start.classList.replace('hide', 'show') 
            setTimeout(() => {
                start.classList.replace('show', 'hideLoader') 
               setTimeout(() => {
                word.classList.remove('hide') 
               }, 500);
                window.addEventListener('mouseover', ()=>{
                    mainInput.focus()
                }) 
                games.forEach(game => { 
                    if (game.idUser === myId) {
                       Object.keys(game.categ).forEach((key, ss) =>{  
                               if (key == categUrl) { 
                                   let fg = [game.categ[key].niveau1, game.categ[key].niveau2,game.categ[key].niveau3, game.categ[key].niveau4, game.categ[key].niveau5,game.categ[key].niveau6]
                                   for (let i = 0; i < fg.length; i++) {  
                                           if (fg[i].niveau == niveauUrl) {
                                               startTimer(fg[i].timing,"end")
                                       }
                                       
                           }
                           }
                          
                       })
                    
                    }
               });
               
            }, 1000);
           
        }else if (status === "end") {
            word.classList.add('hide') 
            start.textContent = "End !"
            start.classList.replace("hideLoader", "show")
            mainInput.blur()
            document.querySelector(".points").textContent = score.textContent + "points"
            games.forEach(game => { 
                if (game.idUser === myId) {
                   Object.keys(game.categ).forEach((key, ss) =>{  
                           if (key == categUrl) { 
                               let fg = [game.categ[key].niveau1, game.categ[key].niveau2,game.categ[key].niveau3, game.categ[key].niveau4, game.categ[key].niveau5,game.categ[key].niveau6]
                               for (let i = 0; i < fg.length; i++) {  
                                       if (fg[i].niveau == niveauUrl) {
                                           let scoreFinal  = parseInt(score.textContent)
                                           let winLose = document.querySelector('.res')
                                           let action = winLose.nextElementSibling
                                           action.children[0].textContent = data.restart
                                           action.children[1].textContent = data.finish
                                           if (scoreFinal < (fg[i].point * 30)/2) {
                                                winLose.textContent = "Not faster !"
                                                winLose.style="color: var(--danger)"
                                                results.children[0].src="../img/1.png"
                                           }
                                           else if (scoreFinal < (fg[i].point * 30)/1.5){
                                                winLose.textContent = "You can do better !"
                                                winLose.style="color: var(--primeVariant)"
                                                  results.children[0].src="../img/2.png"
                                           }else{
                                            winLose.textContent = "Wow what a skill !!!"
                                              winLose.style="color: var(--success)"
                                                results.children[0].src="../img/win.gif"
                                           }
                                   }
                                   
                       }
                       }
                      
                   })
                
                }
           });
           setTimeout(() => {
            start.classList.replace('show', 'hideLoader')
            results.classList.replace('hide', 'show')
           }, 1000);
            window.addEventListener('mouseover', ()=>{
                mainInput.blur()
            })
            window.addEventListener('click', ()=>{
                mainInput.blur()
            })
        } 
      }
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timerInterval);
  isRunning = false;
}

function resetTimer(currentSeconds) {
  clearInterval(timerInterval);
  currentSeconds = totalSeconds;
  isRunning = false;
  updateTimer();
}





// Initial display
/* updateTimer(); */


 

function saveGame(params) {
    games.forEach(game => { 
        if (game.idUser === myId) {
           Object.keys(game.categ).forEach((key, ss) =>{  
                   if (key == categUrl) { 
                       let fg = [game.categ[key].niveau1, game.categ[key].niveau2,game.categ[key].niveau3, game.categ[key].niveau4, game.categ[key].niveau5,game.categ[key].niveau6]
                       for (let i = 0; i < fg.length; i++) {  
                               if (fg[i].niveau == niveauUrl) {
                                   fg[i].score = score.textContent 

                                   fg[i].success = true
                           }
                           
               }
               }
              
           })
        
        }
   });
   localStorage.setItem('games', JSON.stringify(games));
   location.href = '../index.html'
}
function restart(){
       location.reload()
}
return{
    tester: tester,
    go: go, 
    restart: restart,
    saveGame: saveGame
}
}
let langue = (langages[0].langue ==="fr")? fr : en
script(langue)