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
    "existEmail": "L'adresse e-mail actuelle existe dejà !",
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
    "finish": "Terminer",
    "renseign": "Renseignez les champs pour continuer...",
    "forgot": "Mot de passe oublié",
    "prefLog" : `Je n'ai pas de compte, je souhaite m'<a href="signup.html">inscrire</a>`,
    "prefSign": `J'ai dejà un compte, je veux me <a href="login.html">connecter</a>`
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
    "existEmail": "This current e-mail address already exists !",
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
    "forgot": "Forgot password",
    "prefLog": `I don't have an account, I want to <a href="signup.html">sign up</a>`,
    "prefSign": `I already have an account, I want to <a href="login.html">log in</a>`
};

const langages = JSON.parse(localStorage.getItem('langages')) || []; 
function script(data) {
    const users = JSON.parse(localStorage.getItem('users')) || []; 
    const token = JSON.parse(localStorage.getItem('token')) || []; 
   
let lang = {langue: "en"}
if (Array.isArray(langages) && langages.length === 0) { // Vérifie si c'est un tableau vide
           
    langages.push(lang); // Ajoute l'objet dans le tableau
    localStorage.setItem('langages', JSON.stringify(langages)); // Met à jour localStorage
}

const setting = document.querySelector('.setting svg')
const menu = document.querySelector('.menu') ;
const flags = document.querySelector('.flags')
let etat = false
let etatF = false
if (menu) {
    menu.classList.add('hide')
flags.classList.add('hide')


window.addEventListener('click', ()=>{
    etat=false
    etatF = false
    menu.classList.replace('show','hide')
    flags.classList.replace('show','hide')
})
menu.addEventListener('click', (e)=>{
    e.stopPropagation()
    etat=true
    etatF=false
    menu.classList.replace('hide','show')
    flags.classList.replace('show','hide')
})
flags.addEventListener('click', (e)=>{
    e.stopPropagation()
    etatF=false 
    flags.classList.replace('show','hide')
})

setting.addEventListener('click', (e)=>{
    flags.classList.replace('show','hide')
    etatF = false
    e.stopPropagation()
    etat =! etat;
    if (etat === true) { 
        menu.classList.replace('hide','show')
        menu.children[1].children[0].textContent = data.langue
        menu.children[2].textContent = data.competition
        menu.children[3].textContent = data.pratique
    }
    else{
        menu.classList.replace('show','hide')
    }
})
let btnFlag = document.getElementById('btnflag')
btnFlag.addEventListener('click', (e)=>{ 
    e.stopPropagation()
    etatF =! etatF;
    if (etatF === true) { 
        flags.classList.replace('hide','show')
    }
    else{
        flags.classList.replace('show','hide')
    }
})


let allFlafs = document.querySelectorAll(".flags img")
allFlafs.forEach((flag) => {
    if (langages[0].langue === "fr") {
        document.querySelectorAll('.flag')[2].src = allFlafs[0].src
    }else{
        document.querySelectorAll('.flag')[2].src = allFlafs[1].src
    }
    flag.addEventListener('click', ()=>{
        etatF = false
        document.querySelectorAll('.flag')[2].src = flag.src
        langages[0].langue = flag.alt; // Ajoute l'objet dans le tableau
        localStorage.setItem('langages', JSON.stringify(langages)); // Met à jour localStorage
        (flag.alt === "fr")?script(fr) : script(en)
      
    })
});
let logout = document.getElementById('logout') 
    
    if (token[0].id && token[0].id !== "0") {
        logout.textContent = data.logout
        logout.addEventListener('click',()=>{
            token[0].id = "0"
            localStorage.setItem('token', JSON.stringify(token)); 
            location.href="pages/login.html" 
        })
    }
    else{
        logout.textContent = data.login
        logout.addEventListener('click',()=>{
            location.href="pages/login.html"
        })
    }

}

const inputs = document.querySelectorAll('.input input')
inputs.forEach(input => {
    input.addEventListener('focus', ()=>{ 
        let dd =input.nextElementSibling
        dd.style="transform: translateY(-20px); animation: 0.4s all ease-in-out forwards;"
        dd.firstChild.style=" background: linear-gradient(45deg, #1A237E 10%, #A0004F);background-clip: text;color: transparent; font-size: 13px;"
    })
    input.addEventListener('blur', ()=>{ 
        if (input.value =="") {
        let dd =input.nextElementSibling
        dd.style="transform: translateY(0px); animation: 0.4s all ease-in-out forwards;"
        dd.firstChild.style="  color: #CFD8DC; font-size: 14px;"   
        }
    })
});


const login = document.getElementById('formLog')
const sign = document.getElementById('formSign') 
if (login) {
    document.querySelector(".forget").textContent = data.forgot
    document.querySelector(".last").innerHTML = data.prefLog
    form(login);    
}
else if (sign) {
    document.querySelector(".last").innerHTML = data.prefSign
   form(sign) 
}
function form(formId) { 
    
        formId.children[1].textContent = data.renseign
     
        let etat = new Array(inputs.length).fill(false);
        for (let i = 0; i < etat.length; i++) {
            inputs[0].addEventListener('change', (e)=>{  
                try {
                    const regex = /^[a-z0-9._%+-]{3,}@[a-z0-9_-]{2,}\.[a-z]{2,}$/;
                    let result = regex.test(e.target.value)
                    if(result===true){ 
                        etat[0]=true
                    }else{
                       error(data.emailEr) 
                       etat[0]=false
                    }
              
                } catch (error) {
                    console.log("erreur: "+error)
                }  
    });
            inputs[1].addEventListener('change', (e)=>{  
                    try {
                        const regex = /^[a-zA-Z@]{3,8}[0-9()-_"@']{3,8}$/;
                        let result = regex.test(e.target.value)
                        if(result===true){ 
                            etat[1]=true
                        }else{
                           error(data.passEr) 
                           etat[1]=false
                        }
                  
                    } catch (error) {
                        console.log("erreur: "+error)
                    }
        });
     
    }
    formId.addEventListener('submit', (e)=>{
        e.preventDefault();
        let id = 1
        if (inputs[0].value ==="") {
            error(data.emailVide) 
        }
        else if (inputs[1].value ==="") {
            error(data.passVide) 
        }
        else{
            
           if (etat[0]===true && etat[1]=== true) {
        if(formId.id ==="formSign"){ 
            let thisEt = false
            users.forEach(lib => { 
                if (lib.email === inputs[0].value.trim()) {
                    error(data.existEmail) 
                    thisEt = false
                }else{
                    id = id + 10
                    thisEt = true
                }
            });
       
          if (thisEt) {
            const tb = {
                id : id, 
                email: inputs[0].value.trim(),
                password: inputs[1].value
            } 
                    users.push(tb)  
                    localStorage.setItem('users', JSON.stringify(users)); 

                    if (Array.isArray(token) && token.length === 0) { // Vérifie si c'est un tableau vide
                        const tk = {
                            id: id,
                        };
                        token.push(tk); // Ajoute l'objet dans le tableau
                        localStorage.setItem('token', JSON.stringify(token)); // Met à jour localStorage
                    } else if (Array.isArray(token)) { // Vérifie si c'est bien un tableau
                        // Modifie l'ID du premier élément
                        if (token.length > 0) {
                            token[0].id = id; // Remplace l'ID du premier objet
                        } else {
                            token.push({ id: id }); // Si le tableau n'a pas d'éléments
                        }
                        localStorage.setItem('token', JSON.stringify(token)); // Met à jour localStorage
                    } else {
                        // Si le contenu de `token` dans localStorage n'est pas un tableau
                        console.error("Données invalides dans localStorage pour 'token'.");
                    } 

                   success(data.successSign)
                }
         
                 }
                 else if (formId.id ==="formLog") {  
                    let verifId = []
                    users.forEach(user => {
                        if (user.email === inputs[0].value.trim() && user.password === inputs[1].value) {
                            verifId.push(user.id)

                        }
                    }); 
                  
                    if (verifId.length > 0) {
                        
if (Array.isArray(token) && token.length === 0) { // Vérifie si c'est un tableau vide
    const tk = {
        id: verifId[0],
    };
    token.push(tk); // Ajoute l'objet dans le tableau
    localStorage.setItem('token', JSON.stringify(token)); // Met à jour localStorage
} else if (Array.isArray(token)) { // Vérifie si c'est bien un tableau
    // Modifie l'ID du premier élément
    if (token.length > 0) {
        token[0].id = verifId[0]; // Remplace l'ID du premier objet
    } else {
        token.push({ id: verifId[0] }); // Si le tableau n'a pas d'éléments
    }
    localStorage.setItem('token', JSON.stringify(token)); // Met à jour localStorage
} else {
    // Si le contenu de `token` dans localStorage n'est pas un tableau
    console.error("Données invalides dans localStorage pour 'token'.");
}

                          success(data.successLog)
                    }else{
                        error(data.erEmPass)
                    }
                 }
                  
                }
                else{
                    error(data.error)
                } 
        }
        

    }) 
     
   } 

   function error(params) {
    setTimeout(logMess(params, '#A0004F'), 2000);
}
const url = new URL(window.location.href)
let niv = url.searchParams.get('niveau')
let ca = url.searchParams.get('categ') 
function success(params) {
     setTimeout(logMess(params, '#1ca2a2'), 2000);
    setTimeout(() => {
        if (ca) { 
              location.href=`game.html?categ=${ca}&niveau=${niv}`
        }else{
            location.href="../"
        }
       
    }, 5000);
}
function logMess(message, color, show) {
    let div = document.createElement('div')
    div.style =`background: ${color}; width: 300px height: auto; padding: 24px 32px; position: fixed; top:50px; right:50px; color: var(--light)`
    div.textContent = message
    document.querySelector('.form').appendChild(div)
    div.classList.add("show")
    setTimeout(() => {
        div.classList.replace('show', 'hide')
    }, 5000);
}

const categories = JSON.parse(localStorage.getItem('categs')) || []; 
let cats = {cc : "Debutant"}
if (Array.isArray(categories) && categories.length === 0) { // Vérifie si c'est un tableau vide
       
    categories.push(cats); // Ajoute l'objet dans le tableau
    localStorage.setItem('categories', JSON.stringify(categories)); // Met à jour localStorage
   
}
let ff =  document.querySelector('#part')
window.addEventListener('load',()=>{
    const cardss = document.querySelectorAll('.card')
    cardss.forEach(card => {
        card.style= "transform: scale(1)"
    });
   if (ff) {
     ff.style="top:0px; opacity:1;"
   }
})
const categs = document.querySelectorAll('.etat span') 
    if (ff) {
        categs[0].textContent = data.deb;
    categs[1].textContent = data.inter;
    categs[2].textContent = data.pro;
    }
const df = ["Debutant", "Intermediaire", "Professionel"]
const dff = [data.deb, data.inter, data.pro]
categories.forEach(cat => {
    for (let i = 0; i < df.length; i++) {
       
         if (cat.cc=== df[i]) { 
        if (ff) {
            categs[i].style = "color: var(--secondary)";
             ff.classList.add(cat.cc) 
        }
       const cardss = document.querySelectorAll('.card')
       cardss.forEach((card, j) => { 
        card.children[2].textContent = `${data.niveau} ${j+1} (${df[i][0]}${df[i][1]}${df[i][2]})`
    });
    }
    }
   

 
})
categs.forEach(categ => { 
   
    categ.addEventListener('click', ()=>{
    
        actualiserCard(categ.id);
        const cardss = document.querySelectorAll('.card')
        cardss.forEach(card => {
            card.style= "transform: scale(0.8)"
        });
        categs[0].style = "color: var(--light)";categs[1].style = "color: var(--light)";categs[2].style = "color: var(--light)";
       ff.classList = "" 
       ff.classList.add(categ.id) 
       categ.style = "color: #C2185B"   
       categories.forEach(cat => {
          cat.cc= categ.id 
         setTimeout(() => {
            cardss.forEach((card, i) => {
                card.style= "transform: scale(1)"
                card.children[2].textContent = `Niveau ${i+1} (${categ.textContent[0]}${categ.textContent[1]}${categ.textContent[2]})`
            });
         }, 200);
       });
       localStorage.setItem('categs', JSON.stringify(categories)); // Met à jour localStorage
         
       openGame()
    })
});

function openGame() {
    
let debutant = document.querySelector('.Debutant')
let intermediaire = document.querySelector('.Intermediaire')
let professionel = document.querySelector('.Professionel')
if (debutant) { 
    const cards = document.querySelectorAll('.Debutant .card')
cards.forEach((card, index) => {
    card.addEventListener('click',()=>{
        location.href=`pages/game.html?categ=debutant&niveau=${index + 1}` 
    })
});
}

if (intermediaire) { 
    const cards = document.querySelectorAll('.Intermediaire .card')
cards.forEach((card, index) => {    
    card.addEventListener('click',()=>{
        location.href=`pages/game.html?categ=intermediaire&niveau=${index + 1}` 
    })
});
}

if (professionel) {
    const cards = document.querySelectorAll('.Professionel .card')
cards.forEach((card, index) => {
    card.addEventListener('click',()=>{
        if (card.classList.contains("nextGame")) {
            location.href=`pages/game.html?categ=professionel&niveau=${index + 1}` 
        }    
    })
    
});
document.querySelectorAll('.next')[0].addEventListener('click',()=>{ console.log('fffffffffff')
            location.href=`pages/game.html?categ=professionel&niveau=${  1}` 
        
    })
}
}
openGame()
const cardIcon = document.querySelectorAll('.card svg')
const cards = document.querySelectorAll('.card') 
const games = JSON.parse(localStorage.getItem('games')) || []; 
function actualiserCard(categ) {
    
games.forEach(game => { 
     if (game.idUser === token[0].id) {
        Object.keys(game.categ).forEach((key, ss) =>{
            if (ff) {
                if (ff.classList !== "") {
                    if (key === categ.toLowerCase()) {  
                        let fg = [game.categ[key].niveau1, game.categ[key].niveau2,game.categ[key].niveau3, game.categ[key].niveau4, game.categ[key].niveau5,game.categ[key].niveau6]
                        for (let i = 0; i < fg.length; i++) {
                            if (cards[i].classList !== "") { 
                               /*  let cc = cards[i].children[1].textContent.toLowerCase().trim()
                                let ccc = cc.replace(/\s+/g,'');  */ 
                               
                                if (fg[i].niveau === i+1) { 
    
    
                                    if (fg[i].success === true) { 
                                        cards[i].children[0].textContent = fg[i].score + ' points' 
                                        cards[i].classList.add('addHover')
                                        cards[i].classList.remove('next') 
                                            cards[i].addEventListener('mouseenter', ()=>{
                                                cards[i].classList.add('addHover') 
                                                 cards[i].style = "opacity:0.7;  transform: scale(1.1);" 
                                            })
                                            cards[i].addEventListener('mouseleave', ()=>{
                                                cards[i].classList.add('addHover') 
                                                 cards[i].style = "opacity:1;  transform: scale(1);" 
                                            })
                                           
                                                cards[i].nextElementSibling.classList.add('nextGame')
                                                cardIcon[i+1].style="display:flex!important"
       
                                    }else{
                                        if (cards[i].classList.contains('nextGame')) {
                                            cardIcon[i].style="display:flex!important"
                                        }
                                        cards[i].children[0].textContent = ""
                                        cards[i].classList.add('next')
                                        cards[i].classList.remove('addHover') 
                                        cards[i].addEventListener('mouseenter', ()=>{
                                            cards[i].classList.add('addHover')
                                            cardIcon[i].style = "display: flex!important"
                                               cards[i].style = "  transform: scale(1.1);"
                                        })
                                        cards[i].addEventListener('mouseleave', ()=>{
                                            cards[i].classList.remove('addHover')
                                            cardIcon[i].style = "display: none"
                                            cardIcon[0].style = "display: flex"
                                               cards[i].style = "transform: scale(1);"
                                        })
                                      
                                                   if (cards[i].classList.contains("next")) {
                                                    if (cards[i].nextElementSibling) {
                                                       cards[i].nextElementSibling.classList.remove('nextGame')  
                                                       cardIcon[i+1].style="display:none!important"
                                                    }
                                                   
                                                   }
                                    }
                            }
                            } 
                }
                }}
            }
           
        })
     
     }
});
}  
actualiserCard(categories[0].cc)

 
 /* open popup score */
 const results = document.querySelector('.result') 
if (results) {
    let action = results.children[2]
    action.children[0].textContent = data.effacer
    action.children[1].textContent = data.fermer 
    function openScore(params) { 
      setTimeout(() => {
       menu.classList.replace('show','hideLoader')
      }, 20);
   results.classList.replace('hide','show')
       let score = 0;
       games.forEach(game => { 
           if (game.idUser === token[0].id) {
              Object.keys(game.categ).forEach((key, ss) =>{   
                          let fg = [game.categ[key].niveau1, game.categ[key].niveau2,game.categ[key].niveau3, game.categ[key].niveau4, game.categ[key].niveau5,game.categ[key].niveau6]
                          for (let i = 0; i < fg.length; i++) {  
                                  score += parseInt(fg[i].score, 0)||0;  
                               
                  }
                 
              })
           
           }
      });
      results.children[1].textContent = `${score} points totals`
      
    }
    document.getElementById('openScore').addEventListener('click', ()=>{
        openScore()
    })
}

 let resetAll = ()=>{
    games.forEach(game => { 
        if (game.idUser === token[0].id) {
           Object.keys(game.categ).forEach((key, ss) =>{   
                       let fg = [game.categ[key].niveau1, game.categ[key].niveau2,game.categ[key].niveau3, game.categ[key].niveau4, game.categ[key].niveau5,game.categ[key].niveau6]
                       for (let i = 0; i < fg.length; i++) {  
                                fg[i].score = "0";
                                fg[i].success = false
                                localStorage.setItem('games', JSON.stringify(games)); 
                                openScore()
                                actualiserCard("Debutant")
                               
                            
               }
              
           })
        
        }
   });
 } 
}
if (langages[0].langue ==="fr") {
   script(fr)
}else{
    script(en)
}