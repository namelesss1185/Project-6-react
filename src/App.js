import MyNav from './layout/MyNav.js';
import Main from './layout/Main.js'
import Hero from './components/Hero.js'
import Skills from './components/Skills.js'
import Projects from './components/Projects.js'
import Email from './components/Email.js'
import './mystyle.css';
import Footer from './components/Footer.js';

function App() {
  return (
    <div className='themainone'>
      <MyNav/>
      <Main>
        <Hero/>
        <Skills/>
        <Projects/>
        <Email/>
        <Footer/>
      </Main>
    </div>
    
  );
}

export default App;
