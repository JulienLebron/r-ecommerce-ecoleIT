import './App.css'
import Footer from './components/Footer';
import Header from './components/Header'
import ProductCard from './components/ProductCard'

function App() {

const products = [
  {
    id: 1,
    name: "Resident Evil 4 (Remake)",
    description: "Survival-horror / action : le remake modernise un classique avec une mise en scène plus tendue.",
    price: "69.99",
    image: "https://image.jeuxvideo.com/medias-md/167898/1678983940-2689-card.jpg",
    newRelease: true,
  },
  {
    id: 2,
    name: "Baldur's Gate 3",
    description: "RPG narratif au tour par tour (D&D) : choix, conséquences, coop et liberté immense.",
    price: "59.99",
    image: "https://image.jeuxvideo.com/medias-md/169139/1691392989-845-card.jpg",
  },
  {
    id: 3,
    name: "Cyberpunk 2077",
    description: "Action-RPG futuriste à Night City : exploration, builds, gunfights et quêtes scénarisées.",
    price: "49.99",
    image: "https://image.jeuxvideo.com/medias-md/169450/1694502994-78-card.jpg",
  },
  {
    id: 4,
    name: "God of War Ragnarök",
    description: "Action-aventure épique : combats nerveux, mise en scène massive, duo Kratos/Atreus.",
    price: "79.99",
    image: "https://image.jeuxvideo.com/medias-md/166749/1667491780-6618-card.jpg",
  },
  {
    id: 5,
    name: "Hogwarts Legacy : L'Héritage de Poudlard",
    description: "Action-RPG dans l’univers Harry Potter : exploration de Poudlard, magie, quêtes et secrets.",
    price: "69.99",
    image: "https://image.jeuxvideo.com/medias-md/167561/1675612899-8187-card.png",
  },
  {
    id: 6,
    name: "Red Dead Redemption 2",
    description: "Western open-world : narration forte, immersion, chasse, braquages et vie de camp.",
    price: "39.99",
    image: "https://image.jeuxvideo.com/medias-md/154041/1540405168-3277-card.jpeg",
  },
  {
    id: 7,
    name: "The Witcher 3 : Wild Hunt",
    description: "RPG open-world : quêtes marquantes, univers dark fantasy, chasse aux monstres et choix moraux.",
    price: "29.99",
    image: "https://image.jeuxvideo.com/medias-md/167050/1670504490-2740-card.jpg",
  },
  {
    id: 8,
    name: "Starfield",
    description: "RPG SF : exploration spatiale, factions, quêtes, création de perso et aventure dans les systèmes.",
    price: "69.99",
    image: "https://image.jeuxvideo.com/medias-sm/169331/1693311594-2600-photo.jpg",
  },
  {
    id: 9,
    name: "The Legend of Zelda : Tears of the Kingdom",
    description: "Aventure open-world : créativité, exploration verticale et liberté totale dans Hyrule.",
    price: "69.99",
    image: "https://image.jeuxvideo.com/medias-md/166920/1669199652-6232-capture-d-ecran.jpg",
  },
  {
    id: 10,
    name: "Elden Ring : Shadow of the Erdtree",
    description: "Extension action-RPG : nouveaux boss, zones, armes et défis pour les aventuriers de l’Entre-Terre.",
    price: "39.99",
    image: "https://image.jeuxvideo.com/medias-md/171950/1719502815-2328-card.jpg",
  },
];


  return (
    <>
      <Header />
      <main>
        <div className="products-container">
          {products.map(product => (
            <ProductCard name={product.name} description={product.description} price={product.price} image={product.image} newRelease={product.newRelease}/>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
