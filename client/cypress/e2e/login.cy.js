describe('Test E2E Connexion et tâches', () => {
  it('Se connecte et vérifie la page tasks', () => {
    // 1️ Ouvre la page de login
    cy.visit('http://localhost:5173/login');

    // 2️ Remplit le formulaire
    cy.get('input[placeholder="Email"]').type('test@example.com');
    cy.get('input[placeholder="Mot de passe"]').type('1234');

    // 3 Soumet le formulaire
    cy.get('button[type="submit"]').click();

    // 4️ Vérifie la redirection vers /tasks
    cy.url({ timeout: 10000 }).should('include', '/tasks');

    // 5️ Vérifie l’affichage du nom complet
    cy.contains('Lucresse pascale nzokou chendjou', { timeout: 10000 });

    // 6️Vérifie qu’au moins une tâche est affichée
    cy.contains('Faire les courses');
    cy.contains('Corriger les devoirs');

    // 7️Vérifie que le bouton "Ajouter" existe
    cy.contains('Ajouter').should('exist');
  });
});
