import { useState } from "react";
import { Button } from "./Button";
// import { DropDown } from "./DropDown";
import { InputField } from "./InputField";
import { SubSectionHeading } from "./SubSectionHeading";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { DropDownOption } from "./DropDownOption";

export const AddToQueue = (props) => {
  const { AddCustomerQueue } = props;
  const [inputValue, setInputValue] = useState("");
  const [serviceType, setServiceType] = useState("Select Service Type");

  const submitHandler = (e) => {
    e.preventDefault();

    if (inputValue.trim !== "" && serviceType !== "Select Service Type") {
      let newCustomer = {
        id: Date.now(),
        customerName: inputValue,
        serviceType: serviceType,
        status: "waiting",
        customerStatus: "Serve",
      };

      AddCustomerQueue(newCustomer);
      setInputValue("");
      setServiceType("Select Service Type");
    }
  };

  const serviceTypeHandler = (e) => {
    setServiceType(e.target.value);
  };

  return (
    <div className="add-to-queue-container border-radius-5 p-4">
      <SubSectionHeading
        text="Add to Queue"
        className="card-title"
        textStyle="text-start text-white font-bold my-2"
      />

      <form
        action=""
        className="flex flex-col items-start"
        onSubmit={submitHandler}
      >
        <InputField
          type="text"
          placeholder="Customer Name"
          className="input-field"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        {/* <DropDown /> */}
        <select
          name="selectServiceType"
          id="selectServiceType"
          className="drop-down-menu"
          onChange={serviceTypeHandler}
          defaultValue={serviceType}
        >
          <DropDownOption value="selectServiceType" option="Select Service Type" />
          <DropDownOption value="consulting" option="Consulting" />
          <DropDownOption value="payment" option="Payment" />
          <DropDownOption value="support" option="Support" />
        </select>

        <div className="add-queue-btn-container flex flex-row justify-center gap-2">
          <Button
            type="submit"
            value="Add Customer"
            className="add-queue-btn text-white"
            icon={<PersonAddIcon />}
          />
        </div>
      </form>
    </div>
  );
};
