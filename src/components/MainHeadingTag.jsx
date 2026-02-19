export const MainHeadingTag = (props) => {
  const { text, textStyle, className } = props;

  return (
    <>
      <h1 className={`${className} ${textStyle}`}>{text}</h1>
    </>
  );
};
