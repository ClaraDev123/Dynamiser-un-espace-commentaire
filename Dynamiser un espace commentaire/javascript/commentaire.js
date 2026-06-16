document.addEventListener("DOMContentLoaded", function() {

    const prenom = document.getElementById("prenom");
    const nom = document.getElementById("nom");
    const commentaire = document.getElementById("commentaire");
    const compteur = document.getElementById("compteur");
    const bouton = document.getElementById("envoyer");
    const zoneCommentaires = document.getElementById("boiteACommentaires");

    console.log("Zone trouvée :", zoneCommentaires);

    commentaire.addEventListener("input", function () {
        if (commentaire.value.length > 500) {
            commentaire.value = commentaire.value.slice(0, 500);
        }
    });

    bouton.addEventListener("click", function () {
        if (
            prenom.value.trim() === "" ||
            nom.value.trim() === "" ||
            commentaire.value.trim() === "" 
        ) {
            alert("Veuillez remplir tous les champs");
            return;
        }

        const nouveauCommentaire = document.createElement("div");
        nouveauCommentaire.innerHTML =
            "<h4>" + prenom.value + " " + nom.value + "</h4>" + 
            "<p>" + commentaire.value + "</p>";

        zoneCommentaires.prepend(nouveauCommentaire);

        prenom.value = "";
        nom.value = "";
        commentaire.value = "";
    });

});