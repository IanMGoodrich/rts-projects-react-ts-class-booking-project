import { Link, type LinkProps } from "react-router-dom";
import { type ComponentPropsWithoutRef, type FC } from "react";

type ButtonProps = {
  textOnly?: boolean,
} & ComponentPropsWithoutRef<"button">;


export type ButtonLinkProps = {
  textOnly?: boolean,
} & LinkProps;  


const Button: FC<ButtonProps | ButtonLinkProps> = ({...props},) => {
  const classNames = `button ${props.textOnly ? 'button--text-only' : ''}`;
  
  if ("to" in props && typeof props.to === 'string') {
    const { textOnly, ...rest } = props as ButtonLinkProps;
    return (
      <Link className={classNames} {...rest} />
    );
  }
  const { textOnly, ...rest } = props as ButtonProps;
  return (
    <button className={classNames} {...rest} />
  );
}

export default Button;
