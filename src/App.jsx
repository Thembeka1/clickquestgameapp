import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.js';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Shop from './Components/Shop';
import { useState, useEffect} from 'react';
import GameArea from './Components/GameArea';


function App() {
  
const [coins, setCoins]= useState(0);
const [coinsPerClick, setCoinsPerClick] = useState(1);
const [upgradeCost, setUpgradeCost]= useState(10);
const [achievement, setAchievement] = useState("");
const [message, setMessage]= useState("");

const level = coinsPerClick;
const teleportMode = coinsPerClick >=5;
//fetch everything from database
useEffect(()=>{
  const saveData = JSON.parse(localStorage.getItem("clickQuest"))

if (saveData){
  setCoins(saveData.coins || 0);
  setCoinsPerClick(saveData.coinsPerClick || 1);
  setUpgradeCost(saveData.upgradeCost || 10);

}
},
[])//end of useeffect
//make sure our app can save

useEffect(()=>{
  localStorage.setItem("clickQuest",
  JSON.stringify({coins, coinsPerClick, upgradeCost})
  );
},
[coins, coinsPerClick, upgradeCost]);

//user feedback
useEffect(()=> {
if (coins >= 500) setAchievement("🏆 click Guru")
  else if (coins >= 100) setAchievement("🌟 Rising Star")
else if (coins >= 10) setAchievement("🎉 Getting Started")

}, [coins]
)
//challenges and difficulty
useEffect(()=>{
if (level==3){
  setMessage("⚡️ Evasive mode Unlocked: Coins are dodgy!");
  setTimeout(()=> setMessage(""), 4000);
}
}, [level])

useEffect(() => {
  if (teleportMode){
    setMessage("Teleport mode Unlocked: Coin Disappears")
    setTimeout(()=> setMessage(""), 4000);
  }
}, [teleportMode]);

const handleClick = () => setCoins((prev) => prev + coinsPerClick);
  const handleUpgrade = () => {
    const upgradeSound = new Audio('/public/Audio/level-up-skill-upgrade-2-387908.mp3')
    if (coins >= upgradeCost) {
      upgradeSound.currentTime = 0;//sound
      upgradeSound.play();
      setCoins((prev) => prev - upgradeCost);
      setCoinsPerClick((prev) => prev + 1);
      setUpgradeCost((prev) => Math.floor(prev * 1.5));
    }
  };

  const handleReset = () => {
    setCoins(0);
    setCoinsPerClick(1);
    setUpgradeCost(10);
    setAchievement("");
    setMessage("");
    localStorage.removeItem("clickQuestData");
  };

  return (
    <>
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 bg-secondary text-black p-4 position-relative">
      <Header coins={coins} coinsPerClick={coinsPerClick} />

      {achievement && (
        <div className="position-absolute top-0 end-0 bg-success text-white px-3 py-2 rounded shadow m-3">
          {achievement}
        </div>
      )}
      {message && (
        <div className="position-absolute top-25 end-0 bg-warning text-dark px-3 py-2 rounded shadow m-3">
          {message}
        </div>
      )}

      <GameArea onClick={handleClick} isEvasive={level >= 3} teleportMode={teleportMode} />
      <Shop coins={coins} upgradeCost={upgradeCost} onUpgrade={handleUpgrade} />
      <Footer onReset={handleReset} />
    
    </div>
    
    </>
  )
}

export default App
