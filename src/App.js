// import 'bootstrap/dist/css/bootstrap.css';

// import './App.css';
// import Greet from './components/Greet';
// import Register from './components/Register';
// import faqData from './data/faqData.json'
// import {io} from 'socket.io-client'
// import {useEffect, useMemo} from 'react'
// import Answe from './components/Answe';
// import { useState } from 'react';
// import { GiReceiveMoney } from 'react-icons/gi';
// function App(props){
// const socket=useMemo(()=> io("http://localhost:3001"),[])

//     const [message,setMessage]=useState("");
// const [room,setRoom]=useState("");
// const [socketId,setSocketId]=useState("");
// const [messages,setMessages]=useState([]);
// const [roomname,setRoomname]=useState()
// console.log(messages)
//    const handleForm=(e)=>{
// e.preventDefault();
// socket.emit("message",{message,room});
// setMessage("")
// console.log(message)
//     }

// const joinHandle=(e)=>{
//     e.preventDefault();
//     socket.emit("join-room",roomname)
//     setRoomname("")

// }


// useEffect(()=>{
//     socket.on('connect',()=>{
//         setSocketId(socket.id)
//         console.log("connected",socket.id)
//     });
//     socket.on("welcome",(mess)=>{
        
//         console.log(mess)
//     });
//     socket.on("received-mess",(receive)=>{
//         console.log("message ",receive)
//         setMessages((pre)=>[...pre,receive])
//     });
//    return ()=>{
//     socket.disconnect()
//     };
// },[])


// return(
//  <div>
//     <form>
//         <input type="text" value={roomname} onChange={(e) => 
//             setRoomname(e.target.value)} placeholder="Type a join name" />
//        <button onClick={joinHandle}>Send Message</button>
//         </form>
//     <div className='bg-info text-center'>
//    <h1 className='bg-success text-white text-center container-fluid'>WELCOME</h1>
// <h5 className='container bg-danger text-white'>{socketId}</h5>
// <form>
// <input type="text" value={message} onChange={(e) => 
//     setMessage(e.target.value)} placeholder="Type a message"  />
//     <input type="text" value={room} onChange={(e) => 
//         setRoom(e.target.value)} placeholder="Type a romm"  />
//           <button onClick={handleForm}>Send Message</button>
// </form>
// </div>

// {
//     messages.map((me,i)=>
//     <h5>{me}</h5>
//     )
// }

//     <h1>hello gyasu</h1>
//     <Register></Register>
//     <Greet></Greet>
    
// <Answe faqData={faqData}/>





//     </div>

// )
// }


// export default App;






// import React from 'react';
// import AppRoutes from './pages/AppRoutes';

// function App() {
//   return <AppRoutes />;
// }

// export default App;










import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Colleges from './pages/Colleges';
import Courses from './pages/Courses';
import Exams from './pages/Exams';
import SearchResults from './pages/SearchResults';
import { SearchProvider } from './context/SearchContext';
import Reviews from './pages/Reviews';

function App() {
  return (
    <SearchProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/colleges" element={<Colleges />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/search" element={<SearchResults />} />
        <Route path="/reviews" element={<Reviews />} />

        </Routes>
      </Router>
    </SearchProvider>
  );
}

export default App;
