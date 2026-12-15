class De {
    constructor(nombreFaces){
       this.nombreFaces=nombreFaces;
    }
       lancer() {   return Math.floor(Math.random()*this.nombreFaces)+1}
   };
   
class Joueur {
    constructor(nom){
        this.nom=nom;
        this.score=0;
        this.pointsTour=0
    }
    ajouterPointsAuScore() { this.score+=this.pointsTour; this.pointsTour };
    ajouterPointsAuTour(points) { this.pointsTour += points};
    perdrePointsTour() { this.pointsTour = 0};
};
   
class Jeu {
    constructor() {
        this.de = new De(6);
        this.nombreDeTour=0;
this.mesJoueurs = [ new Joueur ("Raf la menace"), new Joueur("Alex for sure")];
this.index=0;

}

    changerJoueur() { thid.index==0 ? this.index=1 : this.index=0}

    lancer() {
let joueurenCours=this.mesJoueurs[this.index];
let resultatLancer= this.de.lancer();
if (resultatLancer==1) { joueurenCours.perdrePointsTour(); this.changerJoueur(); return }
joueurenCours.ajouterPointsAuTour()
    };

    conserver() {
        let joueurenCours=this.mesJoueurs[this.index];
        if (joueurenCours.pointsTour==0) return
        joueurenCours.ajouterPointsAuScore();
        if (joueurenCours.score>=30 ) { console.log("Victoire") ; return};
        this.changerJoueur()
    }

    actualiserAffichage() {
        
    }
}



let hassan = new Joueur("Hassan le best");
let monDe= new De(6);
let monJeu = new Jeu();
console.log ("Joueur en cours :  " + monJeu.mesjoueurs[monJeu.index].nom);
monJeu.changerJoueur()
console.log ("Joueur en cours :  " + monJeu.mesjoueurs[monJeu.index].nom);

hassan.ajouterPointsAuTour(monDe.lancer());
hassan.ajouterPointsAuTour(monDe.lancer());
console.log(hassan.pointsTour);
hassan.ajouterPointsAuScore
console.log(hassan.pointsTour + " score: " + hassan.score);

this.boutonLancer = document.querySelector("#lancer").addEventListener('click', ()=> {monJeu.lancer() });
this.boutonConserver = document.querySelector("#conserver");
