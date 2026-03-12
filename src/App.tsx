import { AnimalCard } from "./component/animalCard"

export function App() {

  return (
    <>
      <div>
        <h1>Animais da Selva</h1>
        <AnimalCard 
          name="Leão" 
          species="Panthera leo" 
          isDangerous={true} 
        
        />
        <AnimalCard 
          name="Onça Pintada" 
          species="Panthera onca" 
          isDangerous={true} 
        />
        <AnimalCard 
          name="Suricato" 
          species="Suricata suricatta" 
          isDangerous={false} 
        />
        <AnimalCard 
          name="Bicho-preguiça" 
          species="Bradypus variegatus" 
          isDangerous={false} 
        />
      </div>
    </>
  )
}
