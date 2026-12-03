
import Button from './components/Button'

function App() {
  const onClickEvent =()=>{
    console.log("called")
  }

  return (
    <>
      <Button type='button' onClick={onClickEvent}/>
    </>
  )
}

export default App
