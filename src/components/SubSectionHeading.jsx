export const SubSectionHeading = (props) => {
  const { text, className, textStyle } = props;

  return (
    <>
      <h3 className={`${className} ${textStyle}`}>{text}</h3>
    </>
  );
};
