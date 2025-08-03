import { Link } from 'react-router-dom';
import './YogaPackage.css';
import yogaposter1 from './assets/yogapose1.jpg';
import yogaposter2 from './assets/yogapose2.jpg';
const YogaPackage = () => {
  return (
    <div className="yoga-wrapper">
      <h1 className="yoga-quote">
        “Yoga is the journey of the self, through the self, to the self.” – Bhagavad Gita
      </h1>

      <section className="yoga-section">
        <h2>Why is Yoga Important?</h2>
        <p>
          Yoga is more than just physical movement — it's a way of life. It balances the body and mind,
          reduces stress, improves flexibility, and enhances inner peace. Practicing yoga daily can
          significantly improve mental and physical health.
        </p>
      </section>

      <section className="yoga-slider">
  <div className="slider-container">
    <div className="slider">
      <img
        src={yogaposter1}
        alt="Yoga Pose 1"
        className="slide"
      />
      <img
        src={yogaposter2}
        alt="Yoga Pose 2"
        className="slide"
      />
    </div>
  </div>
</section>


      <section className="yoga-section">
        <h2>How to Begin Practicing Yoga?</h2>
        <p>
          Starting yoga is simple. Begin with basic breathing and stretching techniques, and slowly explore
          more forms of movement and stillness. Here are some key practices:
        </p>
        <ul className="yoga-links">
          <li><Link to="/asanas">🧘‍♀️ Yoga Asanas</Link></li>
          <li><Link to="/pranayama">🌬️ Pranayama (Breathing)</Link></li>
          <li><Link to="/suryanamaskar">🌞 Surya Namaskar</Link></li>
        </ul>
      </section>
    </div>
  );
};

export default YogaPackage;
