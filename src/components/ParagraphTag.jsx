export const ParagraphTag = (props) => {
  const { text, textStyle, className } = props;

  return (
    <>
      <p className={`${className} ${textStyle}`}>{text}</p>
    </>
  );
};
