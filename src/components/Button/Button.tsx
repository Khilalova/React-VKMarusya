import { FC, MouseEventHandler } from "react";

export interface IButtonProps {
  title: string;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit' | 'reset';
  size?: 'small' | 'medium';
  onClick?: MouseEventHandler<HTMLButtonElement>;
  isLoading?: boolean;
  isDisabled?: boolean;
}

export const Button: FC<IButtonProps> = ({
  type,
  title,
  onClick,
  isLoading,
  isDisabled,
  variant = 'primary',
  size = 'medium',
}) => {
  return (
    <button
      className="button"
      type={type}
      onClick={onClick}
      disabled={isDisabled || isLoading}
      data-variant={variant}
      data-size={size}
    >
      {isLoading ? <div>Loading</div> : title}
    </button>
  );
};