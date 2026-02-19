export const InputField = (props) => {
  const { type, placeholder, className, value, onChange } = props;

  return (
    <>
      <input
        type={type}
        className={className}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
    </>
  );
};
