import './App.css';
import Debounce from './debounce/Debounce';
import StarRating from './rating/StarRating';
import {Index} from './redux/index'
import ThrottleSearch from './throttle/ThrottleSearch';
import SocketClient from './websocket/Websocket';

function App() {
  return (
    <>
    <div className="App"> 
        Welcome To React js Low Level Design 
        {/* <Index/> */}
        {/* <SocketClient/> */}
        {/* <StarRating/> */}
        {/* <Debounce/> */}
        <ThrottleSearch/>
    </div>

    </>
  );
}

export default App;
