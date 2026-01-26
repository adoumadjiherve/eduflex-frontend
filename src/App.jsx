import React, { useState, useRef } from 'react';
import axios from 'axios';

export default function App() {
  const [page, setPage] = useState('accueil');
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const chapterRefs = useRef([]);

  const apiConfig = {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  };

  const handleAuth = async () => {
    try {
      const endpoint = authMode === 'register' ? 'register' : 'login';
      const payload = authMode === 'register' ? { name, email, password } : { email, password };
      
      const response = await axios.post(
        `https://eduflex-backend-5zrw.onrender.com/api/${endpoint}`, 
        payload,
        apiConfig
      );

      // Diagnostic : affiche la réponse réelle du backend dans ta console (F12)
      console.log("RÉPONSE DU SERVEUR :", response.data);

      // Extraction intelligente de l'utilisateur (gère plusieurs formats de réponse API)
      const userData = response.data.user || response.data.data?.user || (response.data.email ? response.data : null);
      
      if (userData) {
        setUser(userData);
        alert(authMode === 'register' ? "Compte créé avec succès !" : "Connexion réussie !");
        setPage('dashboard');
      } else {
        alert("Connexion OK, mais impossible de récupérer vos infos profil.");
        // On connecte quand même par sécurité
        setUser({ name: name || "Étudiant" });
        setPage('dashboard');
      }

      setName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      console.error("Erreur détaillée :", error);
      if (error.response && error.response.status === 422) {
        alert(Object.values(error.response.data.errors).flat()[0]);
      } else {
        alert("Erreur de connexion. Vérifiez vos identifiants.");
      }
    }
  };

  const listeCours = [
    { id: 1, t: 'Développement Web Fullstack', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400', intro: "Maîtrisez HTML, CSS, JavaScript et les frameworks modernes.", chapitres: ["Introduction au Web", "Structure HTML5", "Stylisation CSS3", "Logique JavaScript", "Base de données SQL"] },
    { id: 2, t: 'Intelligence Artificielle', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400', intro: "Découvrez les secrets du Machine Learning.", chapitres: ["Histoire de l'IA", "Python pour la Data", "Algorithmes", "NLP", "Éthique"] },
    { id: 3, t: 'Marketing Digital', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400', intro: "Boostez la visibilité en ligne.", chapitres: ["SEO", "Social Media", "Emailing", "Analyse", "Copywriting"] },
    { id: 4, t: 'Design UI/UX', img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=400', intro: "Créez des interfaces centrées utilisateur.", chapitres: ["Principes du Design", "Recherche", "Wireframing", "Prototypage", "Tests"] },
    { id: 5, t: 'Cybersécurité', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400', intro: "Protégez les systèmes critiques.", chapitres: ["Réseaux", "Cryptographie", "Hacking éthique", "Cloud", "Risques"] }
  ];

  const coursFiltres = listeCours.filter(c => c.t.toLowerCase().includes(searchTerm.toLowerCase()));

  const scrollToChapter = (index) => {
    chapterRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div style={styles.appContainer}>
      <nav style={styles.navbar}>
        <div style={styles.logo} onClick={() => setPage('accueil')}>EDUFLEX</div>
        <div style={styles.navLinks}>
          <span style={styles.link} onClick={() => setPage('accueil')}>Accueil</span>
          <span style={styles.link} onClick={() => setPage('dashboard')}>Cours</span>
          {user ? (
            <div style={{display:'flex', alignItems:'center', gap:'15px'}}>
              <span style={styles.userBadge}>Slt, {user.name || "Étudiant"}</span>
              <button style={styles.logoutBtn} onClick={() => {setUser(null); setPage('accueil');}}>Déconnexion</button>
            </div>
          ) : (
            <button style={styles.loginBtn} onClick={() => {setPage('auth'); setAuthMode('login');}}>Connexion / Inscription</button>
          )}
        </div>
      </nav>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {page === 'accueil' && (
          <section style={styles.hero}>
            <div style={styles.heroOverlay}>
              <h1 style={styles.heroTitle}>L'excellence éducative à portée de main</h1>
              <p style={styles.heroSubtitle}>Accédez à des formations de qualité et boostez votre carrière.</p>
              <button style={styles.ctaBtn} onClick={() => {setPage('auth'); setAuthMode('register');}}>Commencer gratuitement</button>
            </div>
          </section>
        )}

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
                      Contenu pédagogique détaillé pour le module {chap}. Apprenez les bases et progressez vers la maîtrise.
                    </p>
                  </div>
                ))}
              </div>

              <div style={styles.courseSidebar}>
                {/* BLOC BIENVENUE */}
                {user && (
                  <div style={styles.welcomeBox}>
                    <p style={{margin: 0, fontSize: '0.8rem', color: '#7f8c8d'}}>Session active :</p>
                    <h4 style={{margin: '5px 0 0 0', color: '#2c3e50'}}>👋 Bienvenue, {user.name || "Étudiant"}</h4>
                  </div>
                )}
                
                <h3 style={{marginBottom: '15px', marginTop: user ? '20px' : '0'}}>Sommaire du cours</h3>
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
  courseList: { listStyle: 'none', padding: 0 },
  welcomeBox: { 
    backgroundColor: 'white', 
    padding: '15px', 
    borderRadius: '8px', 
    borderLeft: '4px solid #2ecc71', 
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    marginBottom: '10px'
  },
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