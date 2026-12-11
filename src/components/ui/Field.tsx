import { useId } from 'react'
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react'

type BaseProps = {
  label: string
  error?: string
  containerClassName?: string
}

export type FieldProps = BaseProps & InputHTMLAttributes<HTMLInputElement>

export function Field({
  label,
  error,
  id,
  containerClassName = '',
  className = '',
  ...rest
}: FieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className={`flex flex-col gap-1 ${containerClassName}`}>
      <label htmlFor={inputId} className="text-xs text-muted">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full h-10 px-3 bg-field text-text text-sm rounded-none border-0 border-b ${
          error ? 'border-danger' : 'border-[#8d8d8d] focus:border-primary'
        } placeholder:text-muted-2 focus:outline-none ${className}`}
        {...rest}
      />
      {error && (
        <span id={errorId} role="alert" className="text-xs text-danger">
          {error}
        </span>
      )}
    </div>
  )
}

export type SelectProps = BaseProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    children: ReactNode
  }

export function Select({
  label,
  error,
  id,
  containerClassName = '',
  className = '',
  children,
  ...rest
}: SelectProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const errorId = `${selectId}-error`

  return (
    <div className={`flex flex-col gap-1 ${containerClassName}`}>
      <label htmlFor={selectId} className="text-xs text-muted">
        {label}
      </label>
      <select
        id={selectId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full h-10 px-3 bg-field text-text text-sm rounded-none border-0 border-b ${
          error ? 'border-danger' : 'border-[#8d8d8d] focus:border-primary'
        } focus:outline-none ${className}`}
        {...rest}
      >
        {children}
      </select>
      {error && (
        <span id={errorId} role="alert" className="text-xs text-danger">
          {error}
        </span>
      )}
    </div>
  )
}
