import { useState } from "react";
import { AddToQueue } from "./components/AddToQueue";
import { CurrentQueue } from "./components/CurrentQueue";
import { MainHeadingTag } from "./components/MainHeadingTag";
import { ParagraphTag } from "./components/ParagraphTag";

import "./App.css";

function App() {
  const [customerQueue, setCustomerQueue] = useState([]);

  const AddCustomerQueue = (newCustomer) => {
    setCustomerQueue((prev) => [...prev, newCustomer]);
  };

  const customerService = (id) => {
    setCustomerQueue(
      customerQueue.map((customer) =>
        customer.id === id
          ? customer.customerStatus === "Serve"
            ? { ...customer, status: "serving", customerStatus: "Complete" }
            : { ...customer, status: "completed", customerStatus: "" }
          : customer,
      ),
    );
  };

  const removeCustomer = (id) => {
    setCustomerQueue(customerQueue.filter((customer) => customer.id !== id));
  };

  return (
    <>
      <div className="App flex flex-col items-center">
        <MainHeadingTag
          text="QUEUE MANAGEMENT SYSTEM"
          className="title"
          textStyle="text-3xl font-bold text-black m-8"
        />
        <ParagraphTag
          text="Manage your customers efficiently"
          className="subtitle"
          textStyle="text-lg font-bold text-gray-700"
        />

        <div className="queue-container flex flex-row justify-center gap-5">
          <AddToQueue AddCustomerQueue={AddCustomerQueue} />
          <CurrentQueue
            customerQueue={customerQueue}
            customerService={customerService}
            removeCustomer={removeCustomer}
          />
        </div>
      </div>
    </>
  );
}

export default App;
