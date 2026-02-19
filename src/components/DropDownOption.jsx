export const DropDownOption = (props) => {
  const { value, option } = props;

  return (
    <>
      <option value={value}>{option}</option>
    </>
  );
};
