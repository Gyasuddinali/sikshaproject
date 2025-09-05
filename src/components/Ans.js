
// import React, { useState } from 'react';
// import { quetion } from './Quetion';

// export default function Ans(props) {
//   const [data, setData] = useState(quetion.map(() => false));

//   const toggleAnswer = (index) => {
//     const newData = [...data];
//     newData[index] = !newData[index];
//     setData(newData);
//   };

//   return (
//     <div className='pt-5 pb-3 bg-info'>
//       {quetion.map((q, index) => (
//         <div key={index} className='container pt-2 bg-white'>
//           <h3 className='container text-center'>
//             <p
//               onClick={() => toggleAnswer(index)}
//               className="container pt-2 bg-white"
//               style={{
//                 padding: '10px',
//                 backgroundColor: '#f1f1f1',
//                 cursor: 'pointer',
//                 fontWeight: 'bold',
//                 borderRadius: '5px',
//                 marginBottom: '5px',
//               }}
//             >
//               {data[index] ? '-' : '+'}
//             </p>
//             {q.text}
//           </h3>

//           {data[index] && <p className='container text-center'>{q.answer}</p>}
//         </div>
//       ))}
//     </div>
//   );
// }



import React from 'react'

export default function Ans({question,answer}) {
  return (
    <div>
<h3>{question}</h3>
<p>{answer}</p>
    </div>
  )
}
