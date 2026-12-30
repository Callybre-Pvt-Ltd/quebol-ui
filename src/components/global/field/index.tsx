import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react'

import { ErrorText, HintText, FieldLabel, FieldWrap, StyledInput, StyledTextArea } from './styled'

interface BaseFieldProps {
  label?: string
  error?: string
  hint?: string
}

export interface TextFieldProps
  extends BaseFieldProps,
    InputHTMLAttributes<HTMLInputElement> {}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, error, hint, ...rest }, ref) => {
    const noteId = useId()
    return (
      <FieldWrap>
        {label && <FieldLabel>{label}</FieldLabel>}
        <StyledInput
          ref={ref}
          $error={Boolean(error)}
          aria-label={label}
          aria-invalid={Boolean(error)}
          aria-describedby={hint || error ? noteId : undefined}
          {...rest}
        />
        {hint && !error && <HintText id={noteId}>{hint}</HintText>}
        {error && (
          <ErrorText id={noteId} role="alert">
            {error}
          </ErrorText>
        )}
      </FieldWrap>
    )
  },
)
TextField.displayName = 'TextField'

export interface TextAreaProps
  extends BaseFieldProps,
    TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, hint, ...rest }, ref) => {
    const noteId = useId()
    return (
      <FieldWrap>
        {label && <FieldLabel>{label}</FieldLabel>}
        <StyledTextArea
          ref={ref}
          $error={Boolean(error)}
          aria-label={label}
          aria-invalid={Boolean(error)}
          aria-describedby={hint || error ? noteId : undefined}
          {...rest}
        />
        {hint && !error && <HintText id={noteId}>{hint}</HintText>}
        {error && (
          <ErrorText id={noteId} role="alert">
            {error}
          </ErrorText>
        )}
      </FieldWrap>
    )
  },
)
TextArea.displayName = 'TextArea'

export interface FormFieldProps extends BaseFieldProps {
  children: ReactNode
}

export function FormField({ label, error, hint, children }: FormFieldProps) {
  return (
    <FieldWrap as="div">
      {label && <FieldLabel>{label}</FieldLabel>}
      {children}
      {hint && !error && <HintText>{hint}</HintText>}
      {error && <ErrorText role="alert">{error}</ErrorText>}
    </FieldWrap>
  )
}
