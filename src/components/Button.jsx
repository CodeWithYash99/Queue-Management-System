export const Button = (props) => {
  const { type, value, className, icon, onClick } = props;

  return (
    <>
      <button type={type} className={className} onClick={onClick}>
        {icon} {value}
      </button>
    </>
  );
};
