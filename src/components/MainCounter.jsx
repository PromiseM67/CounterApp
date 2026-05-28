import "./MainCounter.css"

import {useState} from 'react'
 
 function MainCounter(){
    const [count, setCount] = useState(0);

    function counter (type){

        {type === 'add'
         ? setCount(prev => prev + 1) // prev is the previous state value. prev is the latest value of the state. previous state
         :setCount(prev => prev-1)
        }
        
    }

    function reset (){
        setCount(0)
    }

    console.log(count)

    return (
        <div className = "counter-container">
        {count>0&&<button onClick = {()=>counter('minus')} // passing the functions as on click event handlers depending on the button
        >-</button>}
        <p className="count-value">{count}</p>
        <button onClick = {()=>counter('add')}
        >+</button>
            <div>
                <button onClick = {reset} className='reset-button'>
                reset
                </button>
            </div>
        </div>
    )
};

export default MainCounter;