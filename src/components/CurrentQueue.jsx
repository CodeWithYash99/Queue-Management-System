import { ParagraphTag } from "./ParagraphTag";
// import { QueueItem } from "./QueueItem"; 
import { SubSectionHeading } from "./SubSectionHeading";
import { Button } from "./Button";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";

export const CurrentQueue = (props) => {
  const { customerQueue, removeCustomer, customerService } = props;

  console.log("Customer queue:", customerQueue);

  const customerServiceHandler = (id) => {
    customerService(id);
    console.log(id);
  };

  const removeCustomerHandler = (id) => {
    removeCustomer(id);
  };

  return (
    <div className="current-queue-container w-100 border-2 border-gray-500 p-4">
      <SubSectionHeading
        text="Current Queue"
        className="card-title"
        textStyle="text-start text-white font-bold my-2"
      />

      {customerQueue.length === 0 && (
        <ParagraphTag
          className="subtitle"
          textStyle="text-lg text-white"
          text="No customers in the queue"
        />
      )}

      {/* <QueueItem customerQueue={customerQueue} /> */}

      {/* Render Queue Items */}

      <ul className="flex flex-col gap-4">
        {customerQueue.map((customer) => (
          <li
            key={customer.id}
            className="customer-item flex flex-row justify-between"
          >
            <div className="customer-info flex flex-col items-start gap-2">
              <h4 className="customer-name text-white font-bold">
                {customer.customerName}
              </h4>
              <p className="customer-service-type text-gray-900">
                Service: {customer.serviceType}
              </p>
              <p
                className={`${customer.status === "waiting" ? "text-orange-500 font-semibold" : ""} ${customer.status === "serving" ? "text-green-500 font-semibold" : "text-blue-500 font-semibold"}`}
              >
                {customer.status}
              </p>
            </div>

            <div className="flex flex-row justify-center items-center gap-3">
              {customer.customerStatus === "" ? (
                ""
              ) : (
                <Button
                  className={`text-white font-semibold w-25 h-10 rounded-md cursor-pointer ${
                    customer.customerStatus === "Complete"
                      ? "bg-blue-500"
                      : "bg-green-600"
                  }`}
                  value={customer.customerStatus}
                  onClick={() => customerServiceHandler(customer.id)}
                />
              )}

              <Button
                className="text-white w-12 h-10 bg-red-600 rounded-md cursor-pointer"
                icon={<PersonRemoveIcon />}
                onClick={() => removeCustomerHandler(customer.id)}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
