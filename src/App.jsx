import React, { useState, useRef } from 'react';
import axios from 'axios';

export default function App() {
  const [page, setPage] = useState('accueil');
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);

  // ÉTATS POUR LES INPUTS (BACKEND)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Référence pour le défilement fluide
  const chapterRefs = useRef([]);

  const handleAuth = async () => {
    try {
      if (authMode === 'register') {
        // Inscription : on envoie name, email, password
        const response = await axios.post('https://eduflex-backend-5zrw.onrender.com/api/register', { name, email, password });
        setUser(response.data.user);
        alert("Compte créé avec succès !");
      } else {
        // Connexion : on envoie seulement email et password
        const response = await axios.post('https://eduflex-backend-5zrw.onrender.com/api/login', { email, password });
        setUser(response.data.user);
        alert("Connexion réussie !");
      }

      // Si ça réussit, on va sur le dashboard
      setPage('dashboard');

      // On vide le formulaire
      setName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      console.error("Erreur détaillée :", error);
      
      // Gestion propre des messages d'erreur du backend
      if (error.response && error.response.status === 422) {
        // Erreur de validation (ex: email déjà pris)
        alert(Object.values(error.response.data.errors).flat()[0]);
      } else if (error.response && error.response.status === 401) {
        // Erreur d'identifiants
        alert("Email ou mot de passe incorrect.");
      } else {
        // Erreur générale (serveur éteint, etc.)
        alert("Erreur de connexion au serveur.");
      }
    }
  }; // Fin de handleAuth

  const listeCours = [
    { id: 1, t: 'Développement Web Fullstack', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400', intro: "Maîtrisez HTML, CSS, JavaScript et les frameworks modernes.", chapitres: ["Introduction au Web", "Structure HTML5", "Stylisation CSS3", "Logique JavaScript", "Base de données SQL"] },
    { id: 2, t: 'Intelligence Artificielle', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400', intro: "Découvrez les secrets du Machine Learning.", chapitres: ["Histoire de l'IA", "Python pour la Data", "Algorithmes", "NLP", "Éthique"] },
    { id: 3, t: 'Marketing Digital', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400', intro: "Boostez la visibilité en ligne.", chapitres: ["SEO", "Social Media", "Emailing", "Analyse", "Copywriting"] },
    { id: 4, t: 'Design UI/UX', img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=400', intro: "Créez des interfaces centrées utilisateur.", chapitres: ["Principes du Design", "Recherche", "Wireframing", "Prototypage", "Tests"] },
    { id: 5, t: 'Cybersécurité', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400', intro: "Protégez les systèmes critiques.", chapitres: ["Réseaux", "Cryptographie", "Hacking éthique", "Cloud", "Risques"] }
  ];

  const coursFiltres = listeCours.filter(c => c.t.toLowerCase().includes(searchTerm.toLowerCase()));

  // Fonction pour défiler vers un chapitre précis
  const scrollToChapter = (index) => {
    chapterRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div style={styles.appContainer}>
      {/* NAVBAR */}
      <nav style={styles.navbar}>
        <div style={styles.logo} onClick={() => setPage('accueil')}>EDUFLEX</div>
        <div style={styles.navLinks}>
          <span style={styles.link} onClick={() => setPage('accueil')}>Accueil</span>
          <span style={styles.link} onClick={() => setPage('dashboard')}>Cours</span>
          {user ? (
            <div style={{display:'flex', alignItems:'center', gap:'15px'}}>
              <span style={styles.userBadge}>Slt, {user.name}</span>
              <button style={styles.logoutBtn} onClick={() => {setUser(null); setPage('accueil');}}>Déconnexion</button>
            </div>
          ) : (
            <button style={styles.loginBtn} onClick={() => {setPage('auth'); setAuthMode('login');}}>Connexion / Inscription</button>
          )}
        </div>
      </nav>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* ACCUEIL ORIGINAL */}
        {page === 'accueil' && (
          <section style={styles.hero}>
            <div style={styles.heroOverlay}>
              <h1 style={styles.heroTitle}>L'excellence éducative à portée de main</h1>
              <p style={styles.heroSubtitle}>Accédez à des formations de qualité et boostez votre carrière.</p>
              <button style={styles.ctaBtn} onClick={() => {setPage('auth'); setAuthMode('register');}}>Commencer gratuitement</button>
            </div>
          </section>
        )}

        {/* CONNEXION / INSCRIPTION COMPLÈTE */}
        {page === 'auth' && (
          <section style={styles.sectionCenter}>
            <div style={styles.cardForm}>
              <h2 style={{marginBottom: '20px'}}>{authMode === 'login' ? 'Espace Membre' : 'Créer un compte'}</h2>
              {authMode === 'register' && (
                <input type="text" placeholder="Nom complet" style={styles.input} value={name} onChange={(e) => setName(e.target.value)} />
              )}
              <input type="email" placeholder="Email" style={styles.input} value={email} onChange={(e) => setEmail(e.target.value)} />
              <input type="password" placeholder="Mot de passe" style={styles.input} value={password} onChange={(e) => setPassword(e.target.value)} />
              <button style={styles.ctaBtn} onClick={handleAuth}>
                {authMode === 'login' ? 'Se connecter' : 'S\'inscrire maintenant'}
              </button>
              <p style={{marginTop:'15px', fontSize:'0.85rem'}}>
                {authMode === 'login' ? 
                  <>Nouveau ? <span style={styles.toggle} onClick={() => setAuthMode('register')}>Créer un compte</span></> : 
                  <>Déjà membre ? <span style={styles.toggle} onClick={() => setAuthMode('login')}>Se connecter</span></>
                }
              </p>
            </div>
          </section>
        )}

        {/* DASHBOARD AVEC RECHERCHE */}
        {page === 'dashboard' && (
          <section style={styles.contentSectionScroll}>
            <div style={styles.searchBarRow}>
              <h2>Nos Formations</h2>
              <input type="text" placeholder="Rechercher un cours..." style={styles.searchInput} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <div style={styles.grid}>
              {coursFiltres.map(curso => (
                <div key={curso.id} style={styles.card} onClick={() => {setSelectedCourse(curso); setPage('cours');}}>
                  <div style={{...styles.cardImg, backgroundImage: `url(${curso.img})`}}></div>
                  <div style={{padding: '15px'}}><h3>{curso.t}</h3><button style={styles.smallBtn}>Suivre le cours</button></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* INTERFACE COURS : SOMMAIRE CLIQUABLE */}
        {page === 'cours' && selectedCourse && (
          <section style={styles.contentSection}>
            <button onClick={() => setPage('dashboard')} style={styles.backBtn}>← Retour au catalogue</button>
            <div style={styles.courseWrapper}>
              <div style={styles.scrollableContent}>
                <h1 style={{color: '#2c3e50'}}>{selectedCourse.t}</h1>
                <p style={styles.introText}>{selectedCourse.intro}</p>
                <hr style={{margin: '30px 0', border: '0.5px solid #eee'}} />
                
                {selectedCourse.chapitres.map((chap, index) => (
                  <div key={index} ref={el => chapterRefs.current[index] = el} style={{marginBottom: '50px', paddingTop: '10px'}}>
                    <h3 style={{color: '#3498db', fontSize: '1.5rem'}}>Chapitre {index + 1} : {chap}</h3>
                    <p style={styles.pText}>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
                      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                    </p>
                  </div>
                ))}
              </div>

              <div style={styles.courseSidebar}>
                <h3 style={{marginBottom: '15px'}}>Sommaire cliquable</h3>
                <ul style={styles.courseList}>
                  {selectedCourse.chapitres.map((chap, index) => (
                    <li key={index} style={styles.courseItemLink} onClick={() => scrollToChapter(index)}>
                      {index + 1}. {chap}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}
      </main>
      <footer style={styles.footer}>&copy; 2026 EDUFLEX - Tous droits réservés</footer>
    </div>
  );
}

// STYLES
const styles = {
  appContainer: { height: '100vh', display: 'flex', flexDirection: 'column', width: '100vw', fontFamily: 'Arial', overflow: 'hidden' },
  navbar: { display: 'flex', justifyContent: 'space-between', padding: '15px 5%', backgroundColor: '#1a252f', color: 'white', alignItems: 'center', zIndex: 10 },
  logo: { fontSize: '1.8rem', fontWeight: 'bold', cursor: 'pointer', color: '#3498db' },
  navLinks: { display: 'flex', gap: '30px', alignItems: 'center' },
  link: { cursor: 'pointer' },
  loginBtn: { padding: '10px 20px', backgroundColor: '#3498db', border: 'none', color: 'white', borderRadius: '5px', cursor: 'pointer' },
  logoutBtn: { padding: '8px 15px', backgroundColor: '#e74c3c', border: 'none', color: 'white', borderRadius: '5px', cursor: 'pointer' },
  userBadge: { fontSize: '0.9rem', color: '#bdc3c7' },
  hero: { flex: 1, backgroundImage: 'url("https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200")', backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  heroOverlay: { backgroundColor: 'rgba(0,0,0,0.7)', padding: '50px', borderRadius: '10px', textAlign: 'center', color: 'white', maxWidth: '700px' },
  heroTitle: { fontSize: '2.5rem', marginBottom: '15px' },
  heroSubtitle: { fontSize: '1.1rem', marginBottom: '25px' },
  contentSectionScroll: { padding: '40px 5%', flex: 1, overflowY: 'auto' },
  contentSection: { padding: '20px 5%', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  searchBarRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '30px', alignItems: 'center' },
  searchInput: { padding: '12px 20px', width: '300px', borderRadius: '25px', border: '1px solid #ddd' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '25px' },
  card: { border: '1px solid #eee', borderRadius: '10px', overflow: 'hidden', cursor: 'pointer', transition: '0.3s' },
  cardImg: { height: '150px', backgroundSize: 'cover', backgroundPosition: 'center' },
  courseWrapper: { display: 'flex', gap: '40px', flex: 1, overflow: 'hidden' },
  scrollableContent: { flex: 3, overflowY: 'auto', paddingRight: '20px' },
  courseSidebar: { flex: 1, backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '10px', height: 'fit-content' },
  courseItemLink: { padding: '12px', borderBottom: '1px solid #eee', cursor: 'pointer', color: '#3498db', fontSize: '0.9rem' },
  pText: { lineHeight: '1.8', color: '#444', fontSize: '1.1rem' },
  sectionCenter: { flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f4f7f6' },
  cardForm: { backgroundColor: 'white', padding: '40px', borderRadius: '10px', width: '350px', textAlign: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' },
  input: { width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '5px' },
  ctaBtn: { padding: '12px 25px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
  toggle: { color: '#3498db', cursor: 'pointer', fontWeight: 'bold' },
  backBtn: { background: 'none', border: 'none', color: '#3498db', cursor: 'pointer', fontWeight: 'bold', marginBottom: '15px' },
  smallBtn: { marginTop: '10px', padding: '8px 15px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px' },
  footer: { padding: '10px', textAlign: 'center', backgroundColor: '#1a252f', color: '#7f8c8d', fontSize: '0.8rem' }
};