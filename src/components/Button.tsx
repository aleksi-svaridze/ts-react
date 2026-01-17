type ButtonProps = {
  backgroundColor: string;
  color: string;
  padding: string;
  cursor?: string;
};

function Button({ backgroundColor, color, padding, cursor }: ButtonProps) {
  return (
    <button
      style={{
        backgroundColor: backgroundColor,
        color: color,
        padding: padding,
        cursor: cursor,
      }}
    >
      Click me
    </button>
  );
}

export default Button;
