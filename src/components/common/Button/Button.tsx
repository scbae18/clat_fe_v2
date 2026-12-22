import { ReactNode, ButtonHTMLAttributes } from 'react'
import { buttonRecipe } from './Button.css'

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'soft'
  | 'ghost'
  | 'gray'
  | 'outlined'
  | 'text'
  | 'danger'
  | 'endClass'
  | 'deleteClass'

type ButtonSize = 'l' | 'm' | 's' | 'sm' | 'md' | 'lg' | 'form'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  shape?: 'square' | 'capsule'
  fullWidth?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  children?: ReactNode
}

export default function Button({
  variant = 'primary',
  size = 'md',
  shape = 'square',
  fullWidth = false,
  leftIcon,
  rightIcon,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${buttonRecipe({ variant, size, shape, fullWidth })}${className ? ` ${className}` : ''}`}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  )
}
