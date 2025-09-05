import { useEffect, useState } from "react";


import { ToastContainer,toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { NotificationContainer, NotificationManager } from "react-notifications";
import 'react-notifications/lib/notifications.css';

{/* <link rel="stylesheet" type="text/css" href="path/to/notifications.css"></link> */}


function Register(){
    
    const [user,setuser]=useState({
        name:"",
        password:"",
        email:"",
    });

    const inputchange=(event)=>{
const name=event.target.name;
const value=event.target.value;
setuser({...user,[name]:value})
console.log(user);
    };

    const handledata=(e)=>{
e.preventDefault();

    }
const notifications=()=>{
    
   // NotificationManager.warning("hii")
   toast.success("Success with custom options!", {
    position: "top-center",
    style: {
        fontSize: '20px',   
        padding: '25px',   
        width: '500px',     
      },
  
  });
  
}


    const [count ,setCounts]=useState(0);
    <button onClick={()=>{setCounts(count+1)}}>countButton {count}</button>
    // useEffect(()=>{
    //     alert("hello");
    // },[count])
    return(
<div>
    <button onClick={notifications}>notifications</button>
<form>
<button onClick={()=>{setCounts(count+1)}}>countButton {count}</button>

<label htmlFor="name">Name</label>
<input type="text" name="name" value={handledata} onChange={inputchange}></input> <br></br>
<label htmlFor="password">Password</label>
<input type="password" name="password" value={handledata} onChange={inputchange}></input><br></br> 
<label htmlFor="email">Email</label>
<input type="eamil" name="email" value={handledata} onChange={inputchange}></input> <br></br>
<button onClick={()=>handledata}> Register</button>


</form>
<ToastContainer></ToastContainer>
<NotificationContainer/>
</div>
    );
}
export default Register;