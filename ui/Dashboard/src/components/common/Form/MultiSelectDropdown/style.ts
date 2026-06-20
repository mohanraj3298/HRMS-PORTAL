export const menuProps = () => {
  const height = 48;
  const paddingTop = 8;
  return {
    PaperProps: {
      style: {
        maxHeight: height * 4.5 + paddingTop,
        width: 250,
      },
    },
  };
};
