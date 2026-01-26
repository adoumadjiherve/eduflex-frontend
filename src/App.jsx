import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

export default function App() {
  const [page, setPage] = useState('accueil');
  const [user, setUser] = useState(null); // Initialisé à null, puis chargé via useEffect
  const [authMode, setAuthMode] = useState('login');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const chapterRefs = useRef([]);

  // RÉCUPÉRATION AUTOMATIQUE AU CHARGEMENT
  useEffect(() => {
    const savedUser = localStorage.getItem('eduflex_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const apiConfig = {
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }
  };

  const handleAuth = async () => {
    try {
      const endpoint = authMode === 'register' ? 'register' : 'login';
      const response = await axios.post(
        `https://eduflex-backend-5zrw.onrender.com/api/${endpoint}`, 
        authMode === 'register' ? { name, email, password } : { email, password },
        apiConfig
      );

      const foundUser = response.data.user || response.data.data || response.data;
      
      const finalUser = {
        ...foundUser,
        name: foundUser.name || name || email.split('@')[0] || "Étudiant"
      };

      // SAUVEGARDE DOUBLE (State + LocalStorage)
      setUser(finalUser);
      localStorage.setItem('eduflex_user', JSON.stringify(finalUser));
      
      setPage('dashboard');
      alert("Succès !");
      
    } catch (error) {
      console.error("ERREUR:", error);
      alert("Vérifiez vos identifiants ou la connexion au serveur.");
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('eduflex_user');
    setPage('accueil');
  };

  const listeCours = [
    { id: 1, t: 'Développement Web Fullstack', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400', intro: "Maîtrisez HTML, CSS, JavaScript et les frameworks modernes.", chapitres: ["Introduction au Web", "Structure HTML5", "Stylisation CSS3", "Logique JavaScript", "Base de données SQL"] },
    { id: 2, t: 'Intelligence Artificielle', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400', intro: "Découvrez les secrets du Machine Learning.", chapitres: ["Histoire de l'IA", "Python pour la Data", "Algorithmes", "NLP", "Éthique"] },
    { id: 3, t: 'Marketing Digital', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400', intro: "Boostez la visibilité en ligne.", chapitres: ["SEO", "Social Media", "Emailing", "Analyse", "Copywriting"] }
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
              <span style={styles.userBadge}>Slt, {user.name}</span>
              <button style={styles.logoutBtn} onClick={handleLogout}>Déconnexion</button>
            </div>
          ) : (
            <button style={styles.loginBtn} onClick={() => setPage('auth')}>Connexion</button>
          )}
        </div>
      </nav>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {page === 'accueil' && (
          <section style={styles.hero}>
            <div style={styles.heroOverlay}>
              <h1>L'excellence éducative</h1>
              <button style={styles.ctaBtn} onClick={() => {setPage('auth'); setAuthMode('register');}}>S'inscrire</button>
            </div>
          </section>
        )}

        {page === 'auth' && (
          <section style={styles.sectionCenter}>
            <div style={styles.cardForm}>
              <h2>{authMode === 'login' ? 'Connexion' : 'Inscription'}</h2>
              {authMode === 'register' && (
                <input type="text" placeholder="Nom" style={styles.input} onChange={(e) => setName(e.target.value)} />
              )}
              <input type="email" placeholder="Email" style={styles.input} onChange={(e) => setEmail(e.target.value)} />
              <input type="password" placeholder="Pass" style={styles.input} onChange={(e) => setPassword(e.target.value)} />
              <button style={styles.ctaBtn} onClick={handleAuth}>Valider</button>
              <p style={{cursor:'pointer', color:'#3498db', marginTop:'10px'}} onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}>Changer</p>
            </div>
          </section>
        )}

        {page === 'dashboard' && (
          <section style={styles.contentSectionScroll}>
            <h2>Nos Formations</h2>
            <div style={styles.grid}>
              {coursFiltres.map(curso => (
                <div key={curso.id} style={styles.card} onClick={() => {setSelectedCourse(curso); setPage('cours');}}>
                  <div style={{...styles.cardImg, backgroundImage: `url(${curso.img})`}}></div>
                  <div style={{padding: '15px'}}><h3>{curso.t}</h3></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === 'cours' && selectedCourse && (
          <section style={styles.contentSection}>
            <button onClick={() => setPage('dashboard')} style={styles.backBtn}>← Retour</button>
            <div style={styles.courseWrapper}>
              <div style={styles.scrollableContent}>
                <h1>{selectedCourse.t}</h1>
                {selectedCourse.chapitres.map((chap, index) => (
                  <div key={index} ref={el => chapterRefs.current[index] = el} style={{marginBottom: '40px'}}>
                    <h3>{chap}</h3>
                    <p>Contenu du cours...</p>
                  </div>
                ))}
              </div>

              <div style={styles.courseSidebar}>
                <div style={styles.welcomeBox}>
                    <p style={{margin:0, fontSize:'0.7rem'}}>Connecté en tant que :</p>
                    <h4 style={{margin:0}}>👋 {user?.name || "Étudiant"}</h4>
                </div>
                
                <h3 style={{marginTop:'20px'}}>Sommaire</h3>
                {selectedCourse.chapitres.map((chap, index) => (
                  <div key={index} style={styles.courseItemLink} onClick={() => scrollToChapter(index)}>
                    {chap}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

const styles = {
  appContainer: { height: '100vh', display: 'flex', flexDirection: 'column', width: '100vw', fontFamily: 'Arial', overflow: 'hidden' },
  navbar: { display: 'flex', justifyContent: 'space-between', padding: '15px 5%', backgroundColor: '#1a252f', color: 'white', alignItems: 'center' },
  logo: { fontSize: '1.5rem', fontWeight: 'bold', cursor: 'pointer' },
  navLinks: { display: 'flex', gap: '20px', alignItems: 'center' },
  link: { cursor: 'pointer' },
  loginBtn: { padding: '8px 15px', backgroundColor: '#3498db', border: 'none', color: 'white', borderRadius: '5px', cursor: 'pointer' },
  logoutBtn: { padding: '5px 10px', backgroundColor: '#e74c3c', border: 'none', color: 'white', borderRadius: '5px', cursor: 'pointer' },
  userBadge: { fontSize: '0.9rem' },
  hero: { flex: 1, backgroundColor:'#2c3e50', display: 'flex', alignItems: 'center', justifyContent: 'center', color:'white' },
  heroOverlay: { textAlign: 'center' },
  contentSectionScroll: { padding: '20px 5%', flex: 1, overflowY: 'auto' },
  contentSection: { padding: '20px 5%', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' },
  card: { border: '1px solid #eee', borderRadius: '10px', overflow: 'hidden', cursor: 'pointer' },
  cardImg: { height: '120px', backgroundSize: 'cover' },
  courseWrapper: { display: 'flex', gap: '20px', flex: 1, overflow: 'hidden' },
  scrollableContent: { flex: 3, overflowY: 'auto' },
  courseSidebar: { flex: 1, backgroundColor: '#f4f4f4', padding: '15px', borderRadius: '10px' },
  courseItemLink: { padding: '10px 0', borderBottom: '1px solid #ddd', cursor: 'pointer', color: '#3498db' },
  welcomeBox: { backgroundColor: 'white', padding: '10px', borderRadius: '5px', borderLeft: '4px solid #2ecc71', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  sectionCenter: { flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' },
  cardForm: { padding: '30px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', borderRadius: '10px', width: '300px', textAlign: 'center' },
  input: { width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ddd' },
  ctaBtn: { padding: '10px 20px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  backBtn: { background: 'none', border: 'none', color: '#3498db', cursor: 'pointer', marginBottom: '10px' }
};