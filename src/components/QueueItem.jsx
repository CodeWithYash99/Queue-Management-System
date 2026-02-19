// import { Button } from "./Button";
// import PersonRemoveIcon from "@mui/icons-material/PersonRemove";

// export const QueueItem = (props) => {
//   const { customerQueue } = props;

//   return (
//     <ul className="flex flex-col gap-4">
//       {customerQueue.map((customer) => (
//         <li
//           key={customer.id}
//           className="customer-item flex flex-row justify-between"
//         >
//           <div className="customer-info flex flex-col items-start gap-2">
//             <h4 className="customer-name text-white font-bold">
//               {customer.customerName}
//             </h4>
//             <p className="customer-service-type text-gray-900">
//               Service: {customer.serviceType}
//             </p>
//             <p className="">waiting</p>
//           </div>

//           <div className="flex flex-row justify-center items-center gap-2">
//             <Button
//               className="text-white font-semibold w-25 h-10 bg-green-600 rounded-md cursor-pointer"
//               value="Serve"
//             />
//             <Button
//               className="text-white w-25 h-10 bg-red-600 rounded-md cursor-pointer"
//               icon={<PersonRemoveIcon />}
//               onClick={() => removeCustomerHandler(customer.id)}
//             />
//           </div>
//         </li>
//       ))}
//     </ul>
//   );
// };
