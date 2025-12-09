// import React from 'react';
// import {AnimatePresence, motion} from 'framer-motion'
// import LoaderComponent from '../../LoaderComponent';
// import { useRecoilState } from 'recoil';
// import { samFilterCount, samFilterCountLoading } from '../../../store';
// import { Button } from 'antd';

// const ResultSummary = () => {
//   const [isloading, setIsLoading] = useRecoilState(samFilterCountLoading)
//   const [filterDataCount, setFilterDataCount] = useRecoilState(samFilterCount);

//   const handleNext = () => {
//     console.log("NEXT");
//   }
//   return (
//     <div>
//       <AnimatePresence>
//       {
//         <>
//         <motion.div 
//           className="response-container min-w-[30%] max-w-56 px-4 bg-[#fafafa] flex flex-col justify-between"
//           initial={{ opacity: 0, scaleX: 0 }}  
//           animate={{ opacity: 1, scaleX: 1 }}  
//           exit={{ opacity: 0, scaleX: 0 }}  
//           transition={{ duration: 0.5 }}  
//           style={{ originX: 0 }}  
//         >
//             <div className="top-dynamic-section-result flex-1 justify-between">
//               <h3 className="bg-white my-4 py-2 mx-4 rounded">
//                 <span className="h4_Medium !font-bold text-primary ">Result Summary</span>
//               </h3>
//               <div className="middle-container flex align-middle items-center  justify-center h-[87.5%]">
//                 <div className="results-container flex flex-col justify-evenly gap-y-4 ">
//                 <div class="flex flex-col items-center justify-center">
//                     <dd class="text-gray-800 text-center mb-3.5">Total Number of new Accounts that matches Criteria</dd>
//                     {/* {contextHolder} */}
//                     {isloading ?
//                     <LoaderComponent/> :
//                     <dt class="mb-2 text-3xl font-extrabold">{filterDataCount}</dt>
//                   }
//                 </div>
//                 </div>
//               </div>
//             </div>
//             <div className="bottom flex justify-end mb-4">
//               <>
//                 <Button onClick={handleNext} disabled={filterDataCount <= 0} className="bg-primary text-white py-4 px-6">Continue</Button>
//               </>
//             </div>
//           </motion.div>
      
//         </>
//       }
//     </AnimatePresence>
//     </div>
//   );
// }

// export default ResultSummary;
