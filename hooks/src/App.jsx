
import {useState, useEffect } from 'react'
function App() {
  // //1.Without dependency array
  // //it will run at initial render and at every subsepuent re-render of the component.
  // useEffect(() => {
  //   console.log('Use Effect is Working');
  // })
  // return (
  //   <div>
  //     <h1>Hello World</h1>
  //   </div>

  // )
  //2 .with dependency array
  // // it will run at an intitial render and again it will never render
  // useEffect(() => {
  //   console.log('Use Effect is Working');
  // }, [])
  // return (
  //   <div>
  //     <h1>Hello World</h1>
  //   </div>

  // )
  //3 Depependeny array with value
  // it will run at an intitial render and again it will never render
  const[count,setCount]=useState(0);
    useEffect(() => { 
       console.log('Use Effect is Working');
   }, [count])
   return(
    <div>
      <h1>Count: {count} </h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>  
   )
}

export default App;
