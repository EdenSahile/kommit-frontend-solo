export const homeTexts = {
  visitorTitle: 'Prêt(e) pour ton ',
  visitorTitleAccent: 'daily standup ?',
  visitorSubtitle: 'Track tes résultats pour que les jours ne se ressemblent pas.',
  memberTitle: "Quoi de neuf aujourd'hui, ",
  memberTitleAccent: ' ?',
  memberSubtitle: 'Renseigne ton daily du jour ci-dessous.',
  signIn: 'Se connecter',
  signUp: 'Créer un compte',
  signOut: 'Se déconnecter',
}

export const footerTexts = {
  prefix: 'Créé par ',
  linkLabel: 'ViDev',
  linkHref: 'https://www.youtube.com/@videv9858',
  suffix: ' © 2026 Kommit. Tous droits réservés.',
}

export const logoText = 'Kommit'

export const healthTexts = {
  title: 'État des connexions',
  subtitle: 'Vérifie que le front joint bien le serveur et sa base de données.',
  checkServer: 'Vérifier le serveur',
  checkDatabase: 'Vérifier la base de données',
  serverUnreachable: 'Serveur injoignable',
  databaseUnreachable: 'Base injoignable',
  serverOk: (uptimeInSeconds: number) => `Serveur OK, en ligne depuis ${uptimeInSeconds} s`,
  databaseOk: (latencyInMs: number) => `Base OK, ${latencyInMs} ms`,
}
