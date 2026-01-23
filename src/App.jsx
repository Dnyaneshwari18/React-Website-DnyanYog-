import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';
import Programs from './Components/Programs/Programs';
import Title from './Components/Title/Title';
import About from './Components/About/About';
import Campus from './Components/Campus/Campus';
import Contact from './Components/Contact/Contact';
import Footer from './Components/Footer/Footer';
import WhatsApp from './Components/WhatsApp/WhatsApp';
import KeyFeatures from './Components/KeyFeatures/KeyFeatures';
import Testimonials from './Components/Testimonials/Testimonials';

const App = () => {
  return (
    
    <div>
      
      <WhatsApp /> 
      <Navbar />
      <Hero />
      <div className='container'>
        <Title subTitle='OUR PROGRAM' title='What We Offer' />
        <Programs />
        <Title subTitle='OUR APPROACH' title='Why to Learn from DnyanYog? (From Trainer)'/>
        <About />
        <KeyFeatures/>
        <Title subTitle='Gallery' title='Our Institute' />
        <Campus/>
        <Title subTitle='TESTIMONIALS' title='What our student says' />
        <Testimonials/>
        <Title subTitle='Contact Us' title='Get in Touch' />
        <Contact/>
        <Footer/>
      </div>
      
    </div>
  );
};

export default App;
