import ProfileCard from "./components/card"
import './App.css'

function App() {
 

  return (
    
<div className="container">
      <ProfileCard
        name="Ritesh Patil"
        role="Frontend Developer"
        image="https://images.unsplash.com/photo-1767992225724-02410ec164e7?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        skills={["React", "JavaScript", "CSS"]}
      />

      <ProfileCard
        name="Amit Sharma"
        role="Backend Developer"
        image="https://media.istockphoto.com/id/1280215842/photo/curious-looks-from-a-beautiful-cave-on-a-cold-winter-day.jpg?s=2048x2048&w=is&k=20&c=owod_3htViDL39xGve7gyHhD6kwJD6QbH_DlF5ZD614="
        skills={["Node.js", "Express", "MongoDB"]}
      />

      <ProfileCard
        name="Sneha Kulkarni"
        role="UI/UX Designer"
        image="https://images.unsplash.com/photo-1768158984380-5071c359070f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        skills={["Figma", "Design Systems", "Prototyping"]}
      />
    </div>

  
  )
}

export default App
