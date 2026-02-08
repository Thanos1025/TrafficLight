import React, { useEffect, useState } from 'react'
import "./TrafficLight.css"

export const TrafficLight = () => {
    const [currentState, setCurrentState] = useState("red");
    const [timer, setTimer] = useState(10);
    useEffect(() => {
        const timeOut = setTimeout(() => {
            if (timer == 0) {
                switch (currentState) {
                    case "red": {
                        setCurrentState("yellow");
                        break;
                    }
                    case "yellow": {
                        setCurrentState("green");
                        break;
                    }
                    case "green": {
                        setCurrentState("red");
                        break;
                    }
                    default: setCurrentState("");
                }
                setTimer(10);
            } else {
                setTimer(timer - 1);
            }
        }, 1000);
    }, [timer]);
    return (
        <div className='box'>
            <div className='timer'>{timer}</div>
            <div className='trafficlight-stand'>
                <div className={"circle " + (currentState == "red" ? "red" : "")}></div>
                <div className={"circle " + (currentState == "yellow" ? "yellow" : "")}></div>
                <div className={"circle " + (currentState == "green" ? "green" : "")}></div>
            </div>
        </div>
    )
}
