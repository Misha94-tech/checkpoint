// server.js

const mongoose = require('mongoose');
require('dotenv').config();

// Fonction principale async pour gérer toutes les opérations
async function main() {
  try {
    // 1Connexion à MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Connecté à MongoDB !");

    // 2️Définir le schema Person
    const personSchema = new mongoose.Schema({
      name: { type: String, required: true },
      age: Number,
      favoriteFoods: [String]
    });

    // 3️Créer le modèle Person
    const Person = mongoose.model('Person', personSchema);

    // 4️Créer et sauvegarder une seule personne
    const person = new Person({
      name: "John Doe",
      age: 25,
      favoriteFoods: ["pizza", "pasta"]
    });
    const savedPerson = await person.save();
    console.log("Personne sauvegardée :", savedPerson);

    // 5️ Créer plusieurs personnes avec create()
    const arrayOfPeople = [
      { name: "Mary", age: 30, favoriteFoods: ["burrito", "salad"] },
      { name: "Steve", age: 22, favoriteFoods: ["burger", "fries"] },
      { name: "Mary", age: 35, favoriteFoods: ["pizza", "pasta"] }
    ];
    const manyPeople = await Person.create(arrayOfPeople);
    console.log("Plusieurs personnes créées :", manyPeople);

    // 6️Trouver toutes les personnes par nom
    const personName = "Mary";
    const peopleByName = await Person.find({ name: personName });
    console.log(`Personnes trouvées avec le nom ${personName} :`, peopleByName);

    // 7️Trouver une personne par favoriteFoods
    const food = "burrito";
    const personByFood = await Person.findOne({ favoriteFoods: food });
    console.log(`Personne trouvée avec le plat ${food} :`, personByFood);

    // 8️Trouver par ID
    const personId = savedPerson._id; // Exemple : l'ID de John Doe
    const personById = await Person.findById(personId);
    console.log("Personne trouvée par ID :", personById);

    // 9️Classic update : find, edit, save
    const personToUpdate = await Person.findById(personId);
    personToUpdate.favoriteFoods.push("hamburger");
    const updatedPerson = await personToUpdate.save();
    console.log("Personne mise à jour (hamburger ajouté) :", updatedPerson);

    // findOneAndUpdate : mettre à jour l'âge
    const updatedAgePerson = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true } // Retourner le document mis à jour
    );
    console.log("Personne avec âge mis à jour :", updatedAgePerson);

    //  Supprimer une personne par ID
    const removedPerson = await Person.findByIdAndRemove(personId);
    console.log("Personne supprimée :", removedPerson);

    //  Supprimer plusieurs personnes par nom
    const removedMary = await Person.deleteMany({ name: "Mary" });
    console.log("Suppression de toutes les Mary :", removedMary);

    //  Chain search query helpers
    const chainQuery = await Person.find({ favoriteFoods: "burrito" })
      .sort({ name: 1 })       // Trier par nom
      .limit(2)                // Limiter à 2 résultats
      .select({ age: 0 });     // Masquer le champ age
    console.log("Résultat query chainée :", chainQuery);

  } catch (err) {
    console.error("Erreur :", err);
  } finally {
    // Fermer la connexion à MongoDB
    await mongoose.connection.close();
    console.log("Connexion MongoDB fermée.");
  }
}

// Appel de la fonction principale
main();

