/* Réglages du questionnaire.
   ACCESS_CODE : code à 6 caractères que le client saisit à l'ouverture (majuscules/minuscules indifférentes).
   API_TOKEN   : clé partagée avec le script Google (TOKEN dans apps-script.gs). Ne pas changer sans redéployer le script.
   ENDPOINT    : URL de l'application Google Apps Script. Vide = réponses enregistrées seulement sur l'appareil. */
window.CONFIG = {
  ACCESS_CODE: "AGRO27",
  API_TOKEN: "export2027",
  ENDPOINT: "https://script.google.com/macros/s/AKfycby5LCl-ArhG0X-u0aRCju2TxeizRamkeezveaIpfVXGQGkaFeQKFJvGPAWcmGNA1pmQ/exec"
};
