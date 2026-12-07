
import Button from './components/Button'
import Input from './components/Input'

function App() {
  const onClickEvent =()=>{
    console.log("called")
  }

   const onChangeInput =()=>{
    console.log("called")
  }

  return (
    <>
      <Button type='button' onClick={onClickEvent}/>
      <p>click here</p>
      <Input type='text' value="name" placeolder="name" id="1" onChange={onChangeInput}/>
    </>
  )
}

export default App
