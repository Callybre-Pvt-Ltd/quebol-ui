import { useTranslation } from 'react-i18next'

import { ButtonStack, FormStack, Hint } from '@/components/auth/auth-layout/styled'
import { Button } from '@/components/global/button'
import { TextField } from '@/components/global/field'
import { Notice } from '@/components/global/notice'

export interface OtpFormProps {
  email: string
  code: string
  error: string
  busy: boolean
  disabled: boolean
  onChange: (value: string) => void
  onSubmit: () => void
  onResend: () => void
  onBack: () => void
}

export function OtpForm({
  email,
  code,
  error,
  busy,
  disabled,
  onChange,
  onSubmit,
  onResend,
  onBack,
}: OtpFormProps) {
  const { t } = useTranslation('auth')

  return (
    <FormStack
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
      noValidate
    >
      <Hint>{t('otp.sentTo', { email })}</Hint>
      {error && <Notice tone="danger">{error}</Notice>}
      <TextField
        label={t('otp.code')}
        inputMode="numeric"
        autoComplete="one-time-code"
        autoFocus
        maxLength={6}
        placeholder={t('otp.placeholder')}
        value={code}
        onChange={(event) => onChange(event.target.value)}
      />
      <Button type="submit" size="lg" fullWidth loading={busy} disabled={disabled}>
        {t('otp.submit')}
      </Button>
      <ButtonStack>
        <Button type="button" variant="ghost" fullWidth disabled={busy} onClick={onResend}>
          {t('otp.resend')}
        </Button>
        <Button type="button" variant="ghost" fullWidth disabled={busy} onClick={onBack}>
          {t('otp.back')}
        </Button>
      </ButtonStack>
    </FormStack>
  )
}
