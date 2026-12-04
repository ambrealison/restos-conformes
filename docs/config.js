// Base partagée des avis de JT et ER (Supabase).
// La clé « publishable » est faite pour être publique :
// l'écriture reste protégée par le code personnel de JT et de ER (voir supabase/schema.sql).
// Vider ces deux valeurs pour revenir au mode local (avis enregistrés sur l'appareil seulement).
window.LA_CARTE_CONFIG = {
  supabaseUrl: "https://jznuchvxbpbrepcbhfno.supabase.co",
  supabaseKey: "sb_publishable_eAu5tnPNszm-ppAps8oYMw_-NSgSdE9",
};
