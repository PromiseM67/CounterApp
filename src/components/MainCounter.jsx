import {useState} from 'react'
 
 function MainCounter(){
    const [count, setCount] = useState(0);

    function counter (type){

        {type === 'add'
         ? setCount(prev => prev + 1) // prev is the previous state value. prev is the latest value of the state. previous state
         :setCount(prev => prev-1)
        }
        
    }

    console.log(count)
    return (
        <>
        <button onClick = {()=>counter('minus')} // passing the functions as on click event handlers depending on the button
        >-</button>
        {count}
        <button onClick = {()=>counter('add')}
        >+</button>
        </>
    )
};

export default MainCounter;